import React from "react";
import CardBack from "@/components/Card/CardBack";
const page = () => {
  return (
    <div className=" overflow-hidden">
      <header className="mb-10 border-b border-gray-800 pb-4">
        <h1 className="text-3xl font-bold tracking-tight">Tools Dashboard</h1>
        <p className="text-gray-400">Manage the newely added Tools </p>
      </header>
      <CardBack />
    </div>
  );
};

export default page;
