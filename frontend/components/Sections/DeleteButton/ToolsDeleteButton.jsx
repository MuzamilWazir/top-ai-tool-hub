"use client";

import { Trash } from "lucide-react";
import toast from "react-hot-toast";

const ToolsDeleteButton = ({ id, tool, onDelete }) => {
  const handleDelete = async () => {
    if (confirm(`Delete "${tool}"?`)) {
      try {
        const res = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL}/api/tools/DeleteTool/${id}`,
          {
            method: "DELETE",
          }
        );

        const data = await res.json();

        if (data.success) {
          toast.success("✅ Tool deleted!");
          onDelete(id);
        } else {
          toast.error(`❌ ${data.message || "Failed"}`);
        }
      } catch (error) {
        toast.error("❌ Error deleting Tool");
      }
    }
  };

  return (
    <button
      onClick={handleDelete}
      className="flex items-center gap-2 px-4 py-3 rounded-xl border border-[#3B82F6] text-[#3B82F6] hover:text-white hover:bg-[#3B82F6] hover:shadow-[0_0_12px_rgba(59,130,246,0.25)] transition-all duration-300 hover:scale-105"
    >
      <Trash width={15} height={15} className="text-red-400" />
    </button>
  );
};

export default ToolsDeleteButton;
