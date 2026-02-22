import DeleteButton from "@/components/Sections/DeleteButton/UserDeleteButton";
import Link from "next/link";
import React from "react";

export const dynamic = "force-dynamic";

async function getUsers(page = 1) {
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/api/user/getUsers?page=${page}&limit=10`,
    {
      cache: "no-store",
    }
  );
  const data = await res.json();
  if (!data.success) {
    throw new Error("Failed to load users");
  }
  return data;
}

export default async function Page({ searchParams }) {
  const params = await searchParams;
  const currentPage = parseInt(params.page) || 1;
  const response = await getUsers(currentPage);

  const users = response.data || [];
  const { pages } = response.pagination;

  return (
    <div>
      <header className="mb-10 border-b border-gray-800 pb-4">
        <h1 className="text-3xl font-bold tracking-tight">User Management</h1>
        <p className="text-gray-400">Manage and view all users</p>
      </header>
      <div className="bg-[#0F172A] p-8 rounded-2xl border border-[#111827] text-white ">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-[#1F2937] text-gray-400 uppercase text-sm">
              <th className="py-4 px-2">Username</th>
              <th className="py-4 px-2">Email</th>
              <th className="py-4 px-2">Role</th>
              <th className="py-4 px-2">Status</th>
              <th className="py-4 px-2">Delete</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr
                key={user._id}
                className="border-b border-[#1F2937] hover:bg-[#1E293B] transition-colors"
              >
                <td className="py-4 px-2 font-medium">{user.username}</td>
                <td className="py-4 px-2 text-gray-300">{user.email}</td>
                <td className="py-4 px-2">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      user.role === "admin"
                        ? "bg-purple-900 text-purple-200"
                        : "bg-blue-900 text-blue-200"
                    }`}
                  >
                    {user.role}
                  </span>
                </td>
                <td className="py-4 px-2">
                  <span className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-green-500"></span>
                    Active
                  </span>
                </td>
                <td className="py-4 px-2">
                  <DeleteButton id={user._id} username={user.username} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="flex justify-between items-center mt-8">
          <p className="text-gray-400 text-sm">
            Page {currentPage} of {pages}
          </p>
          <div className="flex gap-4">
            <Link
              href={`?page=${currentPage - 1}`}
              className={`px-4 py-2 rounded bg-[#1E293B] border border-[#3B82F6]/30 ${
                currentPage <= 1
                  ? "pointer-events-none opacity-50"
                  : "hover:bg-blue-600"
              }`}
            >
              Previous
            </Link>
            <Link
              href={`?page=${currentPage + 1}`}
              className={`px-4 py-2 rounded bg-[#1E293B] border border-[#3B82F6]/30 ${
                currentPage >= pages
                  ? "pointer-events-none opacity-50"
                  : "hover:bg-blue-600"
              }`}
            >
              Next
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
