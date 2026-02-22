"use client";
import { Trash } from "lucide-react";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";

const ReviewDeleteButton = ({ id }) => {
  const router = useRouter();

  const handleDelete = async () => {
    if (!confirm("Delete this review?")) return;

    try {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/reviews/deleteReview/${id}`,
        { method: "DELETE" }
      );

      if (!res.ok) {
        throw new Error("Delete failed");
      }
      const data = await res.json();
      toast.success(data.message || "Review deleted");
      router.refresh();
    } catch (error) {
      toast.error("Error deleting review");
    }
  };

  return (
    <button
      onClick={handleDelete}
      className="flex items-center gap-2 px-4 py-3 rounded-xl border border-red-500 text-red-400 hover:bg-red-500 hover:text-white transition"
    >
      <Trash size={15} />
    </button>
  );
};

export default ReviewDeleteButton;
