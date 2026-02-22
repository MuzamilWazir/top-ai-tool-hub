import Tool from "../models/tools.model.js";

const AddTool = async (req, res) => {
  try {
    const {
      tool_name,
      category,
      description,
      pricing_model,
      website_url,
      logo_url,
      submitter_name,
      submitter_email,
      company_name,
      additional_information,
      featured = false,
      Forsales = false,
      rating = 0,
      reviews = 0,
      saves = 0,
    } = req.body;

    const existingTool = await Tool.findOne({ tool_name });

    if (existingTool) {
      return res.status(400).json({
        success: false,
        message: "Tool already exists",
      });
    }
    const slug = tool_name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");

    const newTool = await Tool.create({
      tool_name,
      category,
      slug,
      description,
      pricing_model,
      website_url,
      logo_url,
      submitter_name,
      submitter_email,
      company_name,
      additional_information,
      addedBy: req.user.id,
      featured,
      Forsales,
      rating,
      reviews,
      saves,
    });

    return res.status(201).json({
      success: true,
      message: "Tool added successfully",
      data: newTool,
    });
  } catch (error) {
    console.error("Error adding tool:", error);

    if (error.name === "ValidationError") {
      return res.status(400).json({
        success: false,
        message: "Validation error",
        errors: Object.values(error.errors).map((err) => err.message),
      });
    }

    return res.status(500).json({
      success: false,
      message: "Error adding the AI tool",
      error: process.env.NODE_ENV === "development" ? error.message : undefined,
    });
  }
};
const GetToolSubmitByUser = async (req, res) => {
  try {
    const tools = await Tool.find({ addedBy: req.user.id }).sort({
      createdAt: -1,
    });
    res.status(200).json({ success: true, data: tools });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

const UpdateTool = async (req, res) => {
  try {
    const toolId = req.params.id;
    const updateData = req.body;

    if (req.body.status && req.user.role !== "admin") {
      return res.status(403).json({
        success: false,
        message: "Only admin can change tool status",
      });
    }

    const updatedTool = await Tool.findByIdAndUpdate(toolId, updateData, {
      new: true,
    });

    if (!updatedTool) {
      return res
        .status(404)
        .json({ success: false, message: "Tool not found" });
    }

    return res.status(200).json({
      success: true,
      message: "Tool updated successfully",
      data: updatedTool,
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      success: false,
      message: "Error updating tool",
    });
  }
};

const DeleteTool = async (req, res) => {
  try {
    const toolId = req.params.id;
    const deletedTool = await Tool.findByIdAndDelete(toolId);

    if (!deletedTool) {
      return res
        .status(404)
        .json({ success: false, message: "Tool not found" });
    }

    return res.status(200).json({
      success: true,
      message: "Tool deleted successfully",
      data: deletedTool,
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      success: false,
      message: "Error deleting tool",
    });
  }
};

const GetAllTools = async (req, res) => {
  try {
    const tools = await Tool.find().sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      data: tools,
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      success: false,
      message: "Error fetching tools",
    });
  }
};

const GetAllToolsActive = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 9;
    const skip = (page - 1) * limit;

    const { category, pricing_model, minRating, search } = req.query;

    const filter = { status: "Active" };

    if (category) {
      filter.category = category;
    }
    if (pricing_model) {
      filter.pricing_model = pricing_model;
    }
    if (minRating) {
      const num = Number(minRating);
      if (!Number.isNaN(num)) filter.rating = { $gte: num };
    }
    if (search && search.trim() !== "") {
      const safe = search.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      filter.$or = [
        { tool_name: { $regex: safe, $options: "i" } },
        { description: { $regex: safe, $options: "i" } },
        { category: { $regex: safe, $options: "i" } },
      ];
    }

    const total = await Tool.countDocuments(filter);
    const tools = await Tool.find(filter)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    return res.status(200).json({
      success: true,
      data: tools,
      pagination: {
        total,
        page,
        pages: Math.ceil(total / limit),
        hasMore: page < Math.ceil(total / limit),
      },
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      success: false,
      message: "Error fetching tools",
    });
  }
};

const GetToolById = async (req, res) => {
  try {
    const toolId = req.params.id;

    const tool = await Tool.findById(toolId);

    if (!tool) {
      return res
        .status(404)
        .json({ success: false, message: "Tool not found" });
    }

    return res.status(200).json({
      success: true,
      data: tool,
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      success: false,
      message: "Error fetching tool",
    });
  }
};
const searchTool = async (req, res) => {
  try {
    const { q } = req.query;

    // 1. If no query, return empty array immediately
    if (!q || q.trim() === "") {
      return res.json([]);
    }

    // 2. Escape special characters for safety (No install version)
    const safeQuery = q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

    // 3. IMPORTANT: Changed 'name' to 'tool_name' to match your schema
    const tools = await Tool.find({
      tool_name: { $regex: safeQuery, $options: "i" },
    }).limit(20);

    // 4. Return the tools (Check if your frontend expects [tools] or {success: true, data: tools})
    res.json(tools);
  } catch (error) {
    console.error("Search error:", error);
    res.status(500).json({ message: "Server error" });
  }
};

const JustLunch = async (req, res) => {
  try {
    const tools = await Tool.find().sort({ createdAt: -1 }).limit(6);
    const activeTools = tools.filter((item) => item.status === "Active");
    return res.status(200).json({
      success: true,
      data: activeTools,
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      success: false,
      message: "Error fetching tools",
    });
  }
};

const addView = async (req, res) => {
  try {
    await Tool.findByIdAndUpdate(req.params.id, {
      $inc: { reviews: 1 }, // reviews = views
    });

    res.json({ success: true });
  } catch {
    res.status(500).json({ message: "View update failed" });
  }
};

const MostViewTools = async (req, res) => {
  try {
    const tools = await Tool.find({ status: "Active" })
      .sort({ reviews: -1 })
      .limit(9);
    res.json({
      success: true,
      data: tools,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Failed to fetch tools" });
  }
};

const featured = async (req, res) => {
  try {
    const tools = await Tool.find();
    const activeTools = tools.filter((item) => item.featured === true);
    return res.status(200).json({
      success: true,
      data: activeTools,
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      success: false,
      message: "Error fetching tools",
    });
  }
};

const GetToolBySlug = async (req, res) => {
  try {
    const { slug } = req.params;

    const tool = await Tool.findOne({ slug });

    if (!tool) {
      return res.status(404).json({
        success: false,
        message: "Tool not found",
      });
    }

    return res.status(200).json({
      success: true,
      data: tool,
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      success: false,
      message: "Error fetching tool",
    });
  }
};

const GetTotalToolsCount = async (req, res) => {
  try {
    const totalTools = await Tool.countDocuments();

    return res.status(200).json({
      success: true,
      total: totalTools,
    });
  } catch (error) {
    console.error("Error counting tools:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to get tools count",
    });
  }
};

const GetToolsByCategory = async (req, res) => {
  try {
    const { category } = req.params;

    if (!category) {
      return res.status(400).json({
        success: false,
        message: "Category parameter is required",
      });
    }

    const tools = await Tool.find({
      status: "Active",
      category: category,
    }).sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      data: tools,
      count: tools.length,
    });
  } catch (error) {
    console.error("Error fetching tools by category:", error);
    return res.status(500).json({
      success: false,
      message: "Error fetching tools",
    });
  }
};

export {
  AddTool,
  searchTool,
  UpdateTool,
  DeleteTool,
  GetAllTools,
  GetToolById,
  GetAllToolsActive,
  GetToolSubmitByUser,
  JustLunch,
  addView,
  MostViewTools,
  featured,
  GetToolBySlug,
  GetTotalToolsCount,
  GetToolsByCategory,
};
