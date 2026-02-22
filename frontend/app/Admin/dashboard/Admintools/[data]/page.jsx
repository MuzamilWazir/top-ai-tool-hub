import React from "react";
import ToolsDetail from "@/components/Card/ToolsDetail";
import { notFound } from "next/navigation";

const Detailpage = async (props) => {
  const { data: toolId } = await props.params;

  if (!toolId) {
    notFound();
  }

  try {
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/api/tools/GetToolById/${toolId}`
    );

    if (!res.ok) {
      notFound();
    }

    const result = await res.json();

    if (!result.data) {
      notFound();
    }

    const toolData = result.data;

    return (
      <div className="overflow-hidden bg-[#020617]">
        <div className="">
          <div className="col-span-4">
            <ToolsDetail data={toolData} />
            <div className="p-6 bg-[#020617] rounded-xl my-10 mx-3 gap-5 px-6 py-7 hover:border-[#3B82F6] border border-gray-700">
              <h1 className="text-xl font-bold">About {toolData.tool_name} </h1>
              <p className="text-gray-300 mt-4">{toolData.description}</p>
            </div>
          </div>
        </div>
      </div>
    );
  } catch (error) {
    console.error("Error fetching tool:", error);
    notFound();
  }
};

export default Detailpage;
