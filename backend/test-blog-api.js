import FormData from "form-data";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const BASE_URL = "http://localhost:5000/api";

// Helper function to make API calls
async function apiCall(method, endpoint, data = null, files = null) {
  try {
    const url = `${BASE_URL}${endpoint}`;
    const options = {
      method,
      headers: {},
    };

    if (files) {
      const form = new FormData();

      // Add form fields
      if (data) {
        Object.keys(data).forEach((key) => {
          if (typeof data[key] === "object") {
            form.append(key, JSON.stringify(data[key]));
          } else {
            form.append(key, data[key]);
          }
        });
      }

      // Add files (if any exist)
      if (files.thumbnail) {
        form.append("thumbnail", fs.createReadStream(files.thumbnail));
      }
      if (files.authorImage) {
        form.append("authorImage", fs.createReadStream(files.authorImage));
      }

      options.body = form;
      options.headers = form.getHeaders();
    } else if (data) {
      options.headers["Content-Type"] = "application/json";
      options.body = JSON.stringify(data);
    }

    console.log(`\n📤 ${method} ${endpoint}`);
    if (data) console.log("Data:", JSON.stringify(data, null, 2));

    const response = await fetch(url, options);
    const responseData = await response.json();

    console.log(`📥 Status: ${response.status}`);
    console.log("Response:", JSON.stringify(responseData, null, 2));

    return { status: response.status, data: responseData };
  } catch (error) {
    console.error(`❌ Error:`, error.message);
    return { status: 500, error: error.message };
  }
}

// Test Functions
async function testCreateBlog() {
  console.log("\n=== TEST 1: Create Blog ===");
  const blogData = {
    title: "Getting Started with AI",
    excerpt: "Learn the basics of artificial intelligence and how it transforms industries",
    category: "AI-Fundamentals",
    authorName: "John Doe",
    authorTitle: "AI Expert",
    tags: ["AI", "Machine Learning", "Beginner"],
    readTime: "5",
    thumbnailAlt: "AI Cover Image",
    content: JSON.stringify([
      {
        type: "heading",
        text: "Introduction to AI",
        level: 1,
      },
      {
        type: "paragraph",
        text: "Artificial Intelligence is reshaping the world. In this guide, we'll explore the fundamentals.",
      },
      {
        type: "paragraph",
        text: "AI applications are everywhere - from virtual assistants to recommendation systems.",
      },
    ]),
  };

  const result = await apiCall("POST", "/blogs/addblogs", blogData);
  return result.data?.data?._id;
}

async function testGetAllBlogs() {
  console.log("\n=== TEST 2: Get All Blogs ===");
  const result = await apiCall("GET", "/blogs?page=1&limit=10");
  return result;
}

async function testGetBlogBySlug() {
  console.log("\n=== TEST 3: Get Blog by Slug ===");
  // First get all blogs to get a slug
  const blogsResult = await apiCall("GET", "/blogs?page=1&limit=1");
  if (blogsResult.data?.data?.length > 0) {
    const slug = blogsResult.data.data[0].slug;
    const result = await apiCall("GET", `/blogs/${slug}`);
    return result;
  } else {
    console.log("⚠️  No blogs found to test slug endpoint");
  }
}

async function testUpdateBlog(blogId) {
  console.log("\n=== TEST 4: Update Blog ===");
  if (!blogId) {
    console.log("⚠️  No blog ID provided, skipping test");
    return;
  }

  const updateData = {
    title: "Getting Started with AI - Updated",
    excerpt: "Learn the basics of artificial intelligence and how it transforms industries (Updated)",
    content: JSON.stringify([
      {
        type: "heading",
        text: "Introduction to AI",
        level: 1,
      },
      {
        type: "paragraph",
        text: "AI is transforming everything!",
      },
    ]),
    readTime: "7",
  };

  const result = await apiCall("PUT", `/blogs/${blogId}`, updateData);
  return result;
}

async function testDeleteBlog(blogId) {
  console.log("\n=== TEST 5: Delete Blog ===");
  if (!blogId) {
    console.log("⚠️  No blog ID provided, skipping test");
    return;
  }

  const result = await apiCall("DELETE", `/blogs/${blogId}`);
  return result;
}

// Run all tests
async function runTests() {
  console.log("🚀 Starting Blog API Tests...");
  console.log(`Base URL: ${BASE_URL}`);

  try {
    // Test 1: Create blog
    const blogId = await testCreateBlog();

    // Test 2: Get all blogs
    await testGetAllBlogs();

    // Test 3: Get blog by slug
    await testGetBlogBySlug();

    // Test 4: Update blog
    if (blogId) {
      await testUpdateBlog(blogId);
    }

    // Test 5: Delete blog
    if (blogId) {
      await testDeleteBlog(blogId);
    }

    console.log("\n✅ All tests completed!");
  } catch (error) {
    console.error("❌ Test suite error:", error);
  }

  process.exit(0);
}

// Run tests
runTests();
