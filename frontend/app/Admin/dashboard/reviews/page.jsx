import ReviewDeleteButton from "@/components/Sections/DeleteButton/ReviewDeleteButton";
import React from "react";

export const dynamic = "force-dynamic";

async function page() {
  try {
    const apiUrl = process.env.NEXT_PUBLIC_API_URL;

    if (!apiUrl) {
      throw new Error("NEXT_PUBLIC_API_URL is not defined");
    }

    const res = await fetch(`${apiUrl}/api/reviews/allreviews`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
      cache: "no-store",
    });

    if (!res.ok) {
      throw new Error(`API error: ${res.status} ${res.statusText}`);
    }

    const response = await res.json();
    const Data = response.data;
    console.log("Fetched Messages:", Data);

    return (
      <div className="min-h-screen bg-[#020617] p-8 text-white">
        <header className="mb-10 border-b border-gray-800 pb-4">
          <h1 className="text-3xl font-bold tracking-tight">Admin Dashboard</h1>
          <p className="text-gray-400">Manage and view incoming messages</p>
        </header>

        {Data && Data.length > 0 ? (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {Data.map((msg) => (
              <div
                key={msg._id}
                className="group relative flex flex-col justify-between rounded-xl border border-gray-800 bg-[#0f172a]/50 p-6 transition-all duration-300 hover:border-[#3B82F6] hover:shadow-[0_0_20px_-5px_#3B82F6]"
              >
                <div>
                  <div className="mb-4 flex items-center justify-between">
                    <span className="text-xs font-semibold uppercase tracking-wider text-[#3B82F6]">
                      New Review
                    </span>
                    <span className="text-xs text-gray-500">
                      {new Date(
                        msg.createdAt || Date.now()
                      ).toLocaleDateString()}
                    </span>
                    <ReviewDeleteButton id={msg._id} />
                  </div>

                  <h3 className="text-lg font-bold text-white group-hover:text-[#3B82F6] transition-colors">
                    {msg.username || ""}
                  </h3>

                  <div className="mt-4 space-y-2">
                    <p className="text-sm">
                      <span className="text-gray-400">Toolname:</span>{" "}
                      <span className="text-gray-200">
                        {msg.toolId?.tool_name}
                      </span>
                    </p>
                    <p className="text-sm">
                      <span className="text-gray-400">Rating:</span>{" "}
                      <span className="text-blue-400/80 underline decoration-blue-900 underline-offset-4">
                        {msg.rating}
                      </span>
                    </p>
                  </div>

                  <div className="mt-6 rounded-lg bg-[#020617] p-4 border border-gray-800">
                    <p className="text-sm leading-relaxed text-gray-300 italic">
                      "{msg.comment}"
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="flex h-64 flex-col items-center justify-center rounded-xl border-2 border-dashed border-gray-800">
            <p className="text-gray-500 text-lg">
              No messages found in the database.
            </p>
          </div>
        )}
      </div>
    );
  } catch (error) {
    console.error("Error fetching messages:", error);
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-[#020617] p-6 text-center">
        <div className="rounded-lg border border-red-900/50 bg-red-900/10 p-8">
          <h1 className="text-2xl font-bold text-red-500 mb-2">
            Error Loading Messages
          </h1>
          <p className="text-gray-400 mb-4">{error.message}</p>
          <code className="text-xs bg-black p-2 rounded text-red-400">
            Check API: {process.env.NEXT_PUBLIC_API_URL}
          </code>
        </div>
      </div>
    );
  }
}

export default page;
