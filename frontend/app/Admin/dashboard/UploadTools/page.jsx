"use client";

import { CheckCheck, UploadCloud } from "lucide-react";
import { useState } from "react";

export default function UploadCSV() {
  const [file, setFile] = useState(null);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
    setMessage("");
  };

  const handleUpload = async () => {
    if (!file) {
      setMessage("❌ Please select a CSV file");
      return;
    }

    setLoading(true);

    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/admin/upload-csv`,
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
          body: formData,
        }
      );

      const data = await res.json();
      setMessage(data.message || "✅ Upload completed");
    } catch (error) {
      console.error(error);
      setMessage("❌ Error uploading file");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <div className=" bg-[#020617] flex items-center justify-center px-4 h-screen">
        <div className="w-full max-w-xl bg-[#0A0E1A] border border-[#3B82F6]/30 rounded-2xl p-8 shadow-[0_0_30px_rgba(59,130,246,0.15)]">
          <h1 className="text-3xl font-bold text-white mb-2">
            Upload Tools CSV
          </h1>
          <p className="text-gray-400 mb-6">
            Upload a CSV file to bulk import tools into the system.
          </p>

          <label className="flex flex-col items-center justify-center border-2 border-dashed border-[#3B82F6]/40 rounded-xl p-8 cursor-pointer hover:border-[#3B82F6] hover:bg-[#020617] transition-all">
            <UploadCloud className="text-[#3B82F6] mb-3" size={40} />
            <span className="text-gray-300 text-sm">
              {file ? file.name : "Click to select a CSV file"}
            </span>
            <input
              type="file"
              accept=".csv"
              onChange={handleFileChange}
              className="hidden"
            />
          </label>

          <button
            onClick={handleUpload}
            disabled={loading}
            className="mt-6 w-full flex items-center justify-center gap-2 bg-[#3B82F6] text-black font-semibold py-3 rounded-xl hover:bg-blue-400 transition-all disabled:opacity-50"
          >
            {loading ? "Uploading..." : "Upload CSV"}
          </button>

          {message && (
            <div className="mt-6 flex items-center gap-2 text-sm text-green-400">
              <CheckCheck size={18} />
              <span>{message}</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
