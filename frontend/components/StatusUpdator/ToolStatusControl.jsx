"use client";

import { useState } from "react";

export default function ToolStatusControl({ tool, onStatusChange }) {
  const [status, setStatus] = useState(tool.status);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleChange = async (e) => {
    const newStatus = e.target.value;
    const token = localStorage.getItem("token");

    if (!token) {
      setError("Not authorized");
      return;
    }

    try {
      setLoading(true);
      setError(null);

      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/tools/update/${tool._id}`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ status: newStatus }),
        }
      );

      const data = await res.json();

      if (!res.ok) throw new Error(data.message || "Failed to update status");

      setStatus(data.data.status);

      // Update parent table instantly
      if (onStatusChange) onStatusChange(tool._id, data.data.status);
    } catch (err) {
      setError(err.message);
      setStatus(tool.status); // rollback
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col gap-1">
      <select
        value={status}
        onChange={handleChange}
        disabled={loading}
        className="border border-gray-300 rounded-lg px-4 py-2 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-indigo-500 transition duration-200 cursor-pointer"
      >
        <option value="Pending" className="bg-[#1E293B]">
          Pending
        </option>
        <option value="Active" className="bg-[#1E293B]">
          Active
        </option>
        <option value="Rejected" className="bg-[#1E293B]">
          Rejected
        </option>
      </select>

      {loading && <span className="text-xs text-gray-500">Updating...</span>}
      {error && <span className="text-xs text-red-500">{error}</span>}
    </div>
  );
}
