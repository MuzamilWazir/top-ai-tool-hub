"use client";
import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { MoveRight } from "lucide-react";
import { Data, statsData } from "@/Data/DataInfoSection";

// Custom Counter Hook
const useCounter = (end, duration = 2000) => {
  const [count, setCount] = useState(0);
  const elementRef = useRef(null);
  const observerRef = useRef(null);

  useEffect(() => {
    observerRef.current = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          let startTime = null;
          const animate = (timestamp) => {
            if (!startTime) startTime = timestamp;
            const progress = Math.min((timestamp - startTime) / duration, 1);
            const currentCount = Math.floor(progress * end);
            setCount(currentCount);

            if (progress < 1) {
              requestAnimationFrame(animate);
            }
          };
          requestAnimationFrame(animate);

          // Stop observing once animation starts
          if (observerRef.current && elementRef.current) {
            observerRef.current.unobserve(elementRef.current);
          }
        }
      },
      { threshold: 0.5 }
    );

    if (elementRef.current) {
      observerRef.current.observe(elementRef.current);
    }

    return () => {
      if (observerRef.current && elementRef.current) {
        observerRef.current.unobserve(elementRef.current);
      }
    };
  }, [end, duration]);

  return { count, elementRef };
};

// Counter Component
const Counter = ({ end, duration = 2000 }) => {
  const { count, elementRef } = useCounter(end, duration);
  return <span ref={elementRef}>{count}</span>;
};

// Main Component
const InfobarSection = () => {
  return (
    <div className="px-5 py-10">
      <hr className="border-t-2 border-[#3B82F6] w-full my-7" />
      <div className="flex flex-col items-center text-center my-10 gap-6">
        <h2 className="text-3xl md:text-5xl font-bold">
          Everything You Need in One Place
        </h2>
        <p className="text-gray-400 max-w-2xl">
          Discover, bookmark, and create with our highly curated AI tools
          platform designed for everyone
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mt-10">
          {Data.map((item, key) => (
            <div
              key={key}
              className="flex flex-col items-center gap-4 text-center p-6 rounded-lg"
            >
              <item.icon
                className={`${item.iconColor} hover:scale-105 transition-transform duration-300`}
                width={60}
                height={40}
              />
              <h2 className="text-xl font-bold">{item.title}</h2>
              <p className="text-gray-400 text-sm">{item.description}</p>
              <Link
                href={item.Link}
                className={`${item.iconColor} flex items-center gap-1 hover:scale-105 transition-transform duration-300`}
              >
                {item.cta}
                <MoveRight width={18} />
              </Link>
            </div>
          ))}
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 my-10 border border-[#3B82F6] rounded-md p-6">
        {statsData.map((item, key) => (
          <div key={key} className="text-center">
            <div className={`text-3xl font-bold ${item.color}`}>
              <Counter end={item.value} duration={2000} />
              <span>{item.sign}</span>
            </div>
            <p className="text-gray-400">{item.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default InfobarSection;
