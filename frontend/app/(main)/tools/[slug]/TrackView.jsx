"use client";

import { useEffect, useRef } from "react";

const TrackView = ({ toolId }) => {
  const hasTracked = useRef(false);

  useEffect(() => {
    if (!toolId || hasTracked.current) return;

    // Check if this tool view has already been tracked in this session
    const viewedToolsKey = "viewedTools";
    const viewedTools = JSON.parse(
      sessionStorage.getItem(viewedToolsKey) || "{}"
    );

    // If this tool was already viewed in this session, don't track again
    if (viewedTools[toolId]) {
      console.log(`Tool ${toolId} already tracked in this session`);
      hasTracked.current = true;
      return;
    }

    const trackView = async () => {
      try {
        const apiUrl = process.env.NEXT_PUBLIC_API_URL;
        if (!apiUrl) {
          console.error("NEXT_PUBLIC_API_URL is not defined");
          return;
        }

        const response = await fetch(`${apiUrl}/api/tools/view/${toolId}`, {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
          },
        });

        if (!response.ok) {
          console.error(
            `Failed to track view: ${response.status} ${response.statusText}`
          );
          return;
        }

        // Mark this tool as viewed in this session
        viewedTools[toolId] = true;
        sessionStorage.setItem(viewedToolsKey, JSON.stringify(viewedTools));

        const data = await response.json();
        console.log("View tracked successfully:", data);
      } catch (error) {
        console.error("Error tracking view:", error);
      }
    };

    // Mark as tracked to prevent duplicate calls
    hasTracked.current = true;
    trackView();
  }, [toolId]);

  return null;
};

export default TrackView;
