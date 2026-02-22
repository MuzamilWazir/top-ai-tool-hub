import Blog from "../models/blog.js";
import cloudinary from "../utils/cloudinary.js";

// Utility to generate slug
const generateSlug = (text) =>
  text.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

// Helper function to upload file to cloudinary
const uploadToCloudinary = (fileBuffer, folder) => {
  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      { folder },
      (error, result) => {
        if (error) reject(error);
        else resolve(result.secure_url);
      }
    );
    stream.end(fileBuffer);
  });
};

export const createBlog = async (req, res, next) => {
  try {
    const { title, excerpt, category, content, authorName, authorTitle, tags, readTime, thumbnailAlt } = req.body;

    // Validation
    if (!title || !excerpt || !category || !authorName || !content) {
      return res.status(400).json({
        success: false,
        message: "Title, excerpt, category, author name and content are required",
      });
    }

    // Check if thumbnail is provided when required
    if (!req.files?.thumbnail) {
      return res.status(400).json({
        success: false,
        message: "Thumbnail image is required",
      });
    }

    // 1️⃣ Generate unique slug
    let baseSlug = generateSlug(title);
    let slug = baseSlug;
    let counter = 1;
    while (await Blog.findOne({ slug })) {
      slug = `${baseSlug}-${counter}`;
      counter++;
    }

    // 2️⃣ Upload Thumbnail
    const file = req.files.thumbnail[0];
    const thumbnailUrl = await uploadToCloudinary(file.buffer, "blogs/thumbnail");

    // 3️⃣ Upload Author Image
    let authorImageUrl = "";
    if (req.files?.authorImage) {
      const file = req.files.authorImage[0];
      authorImageUrl = await uploadToCloudinary(file.buffer, "blogs/author");
    }

    // 4️⃣ Parse and upload content images
    let contentBlocks = [];
    try {
      contentBlocks = typeof content === "string" ? JSON.parse(content) : content;
    } catch (e) {
      return res.status(400).json({
        success: false,
        message: "Invalid content format. Should be valid JSON or array",
      });
    }

    if (req.files?.contentImages) {
      const uploadPromises = req.files.contentImages.map((file) =>
        uploadToCloudinary(file.buffer, "blogs/content")
      );
      const uploadedUrls = await Promise.all(uploadPromises);

      // Assign uploaded URLs to image blocks
      let imageIndex = 0;
      for (let i = 0; i < contentBlocks.length; i++) {
        if (contentBlocks[i].type === "image" && imageIndex < uploadedUrls.length) {
          contentBlocks[i].url = uploadedUrls[imageIndex];
          imageIndex++;
        }
      }
    }

    // 5️⃣ Create Blog
    const blog = await Blog.create({
      title,
      slug,
      excerpt,
      category,
      thumbnail: { url: thumbnailUrl, alt: thumbnailAlt || title },
      author: {
        name: authorName,
        title: authorTitle || "",
        image: authorImageUrl,
      },
      content: contentBlocks,
      tags: tags ? (typeof tags === "string" ? tags.split(",").map(t => t.trim()) : tags) : [],
      readTime: readTime ? parseInt(readTime) : 5,
    });

    res.status(201).json({ success: true, message: "Blog created successfully", data: blog });
  } catch (error) {
    next(error);
  }
};


/* ----------------------------------
   GET ALL BLOGS
-----------------------------------*/
export const getBlogs = async (req, res, next) => {
  try {
    const page = Number(req.query.page) || 1;
    const limit = Number(req.query.limit) || 10;

    const query = { isPublished: true };

    if (req.query.category) query.category = req.query.category;
    if (req.query.tag) query.tags = req.query.tag;
    if (req.query.search) query.$text = { $search: req.query.search };

    const blogs = await Blog.find(query)
      .sort({ publishedAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit)
      .lean();

    const total = await Blog.countDocuments(query);

    res.status(200).json({
      success: true,
      total,
      page,
      pages: Math.ceil(total / limit),
      data: blogs,
    });
  } catch (error) {
    next(error);
  }
};

/* ----------------------------------
   GET BLOG BY SLUG
-----------------------------------*/
export const getBlogBySlug = async (req, res, next) => {
  try {
    const blog = await Blog.findOne({
      slug: req.params.slug,
      isPublished: true,
    }).lean();

    if (!blog) {
      return res.status(404).json({
        success: false,
        message: "Blog not found",
      });
    }

    res.status(200).json({
      success: true,
      data: blog,
    });
  } catch (error) {
    next(error);
  }
};

/* ----------------------------------
   UPDATE BLOG
-----------------------------------*/
export const updateBlog = async (req, res, next) => {
  try {
    const blog = await Blog.findById(req.params.id);

    if (!blog) {
      return res.status(404).json({
        success: false,
        message: "Blog not found",
      });
    }

    // Handle slug update if title changed
    if (req.body.title && req.body.title !== blog.title) {
      let baseSlug = generateSlug(req.body.title);
      let slug = baseSlug;
      let counter = 1;

      while (await Blog.findOne({ slug, _id: { $ne: blog._id } })) {
        slug = `${baseSlug}-${counter}`;
        counter++;
      }

      blog.slug = slug;
    }

    // Update basic fields
    if (req.body.title) blog.title = req.body.title;
    if (req.body.excerpt) blog.excerpt = req.body.excerpt;
    if (req.body.category) blog.category = req.body.category;
    if (req.body.authorName) blog.author.name = req.body.authorName;
    if (req.body.authorTitle) blog.author.title = req.body.authorTitle;
    if (req.body.tags) blog.tags = typeof req.body.tags === "string" ? req.body.tags.split(",").map(t => t.trim()) : req.body.tags;
    if (req.body.readTime) blog.readTime = parseInt(req.body.readTime);
    if (req.body.isPublished !== undefined) blog.isPublished = req.body.isPublished;

    // Handle thumbnail upload
    if (req.files?.thumbnail) {
      const file = req.files.thumbnail[0];
      blog.thumbnail.url = await uploadToCloudinary(file.buffer, "blogs/thumbnail");
      if (req.body.thumbnailAlt) blog.thumbnail.alt = req.body.thumbnailAlt;
    }

    // Handle author image upload
    if (req.files?.authorImage) {
      const file = req.files.authorImage[0];
      blog.author.image = await uploadToCloudinary(file.buffer, "blogs/author");
    }

    // Handle content updates with new images
    if (req.body.content) {
      let contentBlocks = [];
      try {
        contentBlocks = typeof req.body.content === "string" ? JSON.parse(req.body.content) : req.body.content;
      } catch (e) {
        return res.status(400).json({
          success: false,
          message: "Invalid content format. Should be valid JSON or array",
        });
      }

      if (req.files?.contentImages) {
        const uploadPromises = req.files.contentImages.map((file) =>
          uploadToCloudinary(file.buffer, "blogs/content")
        );
        const uploadedUrls = await Promise.all(uploadPromises);

        let imageIndex = 0;
        for (let i = 0; i < contentBlocks.length; i++) {
          if (contentBlocks[i].type === "image" && imageIndex < uploadedUrls.length) {
            contentBlocks[i].url = uploadedUrls[imageIndex];
            imageIndex++;
          }
        }
      }

      blog.content = contentBlocks;
    }

    await blog.save();

    res.status(200).json({
      success: true,
      message: "Blog updated successfully",
      data: blog,
    });
  } catch (error) {
    next(error);
  }
};

/* ----------------------------------
   DELETE BLOG
-----------------------------------*/
export const deleteBlog = async (req, res, next) => {
  try {
    const blog = await Blog.findByIdAndDelete(req.params.id);

    if (!blog) {
      return res.status(404).json({
        success: false,
        message: "Blog not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Blog deleted successfully",
    });
  } catch (error) {
    next(error);
  }
};
