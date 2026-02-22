"use client";

import { Trash } from "lucide-react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";

const DeleteButton = ({ id, username }) => {
  const router = useRouter();

  const handleDelete = async () => {
    if (confirm(`Delete "${username}"?`)) {
      try {
        const res = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL}/api/user/deleteUser/${id}`,
          {
            method: "DELETE",
          }
        );

        const data = await res.json();

        if (data.success) {
          toast.success("✅ User deleted!");
          router.refresh();
        } else {
          toast.error(`❌ ${data.message || "Failed"}`);
        }
      } catch (error) {
        toast.error("❌ Error deleting user");
      }
    }
  };

  return (
    <button
      onClick={handleDelete}
      className="flex items-center gap-2 px-4 py-3 rounded-xl text-[#9CA3AF] hover:text-white hover:bg-[#111827] hover:shadow-[0_0_12px_rgba(59,130,246,0.25)] transition-all duration-300 hover:scale-105"
    >
      <Trash width={15} height={15} className="text-red-400" />
      Delete
    </button>
  );
};

export default DeleteButton;
