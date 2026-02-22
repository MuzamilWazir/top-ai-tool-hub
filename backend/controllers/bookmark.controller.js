import Bookmark from "../models/bookmark.js";
import Tool from "../models/tools.model.js";

const toggleBookmark = async (req, res) => {
  try {
    const userId = req.user.id;
    const { toolId } = req.params;

    const tool = await Tool.findById(toolId);
    if (!tool) {
      return res.status(404).json({ message: "Tool not found" });
    }

    const existing = await Bookmark.findOne({ userId, toolId });

    if (existing) {
      await Bookmark.deleteOne({ userId, toolId });

      const updatedTool = await Tool.findByIdAndUpdate(
        toolId,
        { $inc: { saves: -1 } },
        { new: true }
      );

      return res.json({
        bookmarked: false,
        saves: updatedTool.saves,
      });
    }

    await Bookmark.create({ userId, toolId });

    const updatedTool = await Tool.findByIdAndUpdate(
      toolId,
      { $inc: { saves: 1 } },
      { new: true }
    );

    res.json({
      bookmarked: true,
      saves: updatedTool.saves,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Bookmark failed" });
  }
};

const MostSaveTools = async (req, res) => {
  try {
    const tools = await Tool.find({ status: "Active" })
      .sort({ saves: -1 })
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

export { toggleBookmark, MostSaveTools };
