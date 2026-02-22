"use client";
import React, { useState, useEffect } from "react";
import {
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

const AdminCharts = () => {
  const [tools, setTools] = useState([]);
  const [chartData, setChartData] = useState([]);
  const [categoryData, setCategoryData] = useState([]);

  useEffect(() => {
    fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/tools/ActiveTools`)
      .then((res) => res.json())
      .then((data) => {
        const toolsList = data.data || [];
        setTools(toolsList);
        processChartData(toolsList);
      })
      .catch((err) => console.log(err));
  }, []);

  const processChartData = (toolsData) => {
    // ---- DO NOT TOUCH (Growth Trend Data) ----
    const monthlyData = [
      { month: "Jan", tools: 12 },
      { month: "Feb", tools: 19 },
      { month: "Mar", tools: 15 },
      { month: "Apr", tools: 25 },
      { month: "May", tools: 22 },
      { month: "Jun", tools: 30 },
      { month: "Jul", tools: 28 },
      { month: "Aug", tools: 32 },
      { month: "Sep", tools: 27 },
      { month: "Oct", tools: 35 },
      { month: "Nov", tools: 40 },
      { month: "Dec", tools: 38 },
    ];

    // ---- CATEGORY LOGIC (TOP 9 + OTHER) ----
    const categoryCount = {};

    toolsData.forEach((tool) => {
      const category = tool.category?.trim() || "Uncategorized";
      categoryCount[category] = (categoryCount[category] || 0) + 1;
    });

    const sortedCategories = Object.entries(categoryCount)
      .map(([name, value]) => ({ name, value }))
      .sort((a, b) => b.value - a.value);

    const topNine = sortedCategories.slice(0, 9);
    const rest = sortedCategories.slice(9);

    const otherTotal = rest.reduce((sum, item) => sum + item.value, 0);

    if (otherTotal > 0) {
      topNine.push({
        name: "Other",
        value: otherTotal,
      });
    }

    setChartData(monthlyData);
    setCategoryData(topNine);
  };

  const COLORS = [
    "#3B82F6",
    "#10B981",
    "#F59E0B",
    "#EF4444",
    "#8B5CF6",
    "#EC4899",
    "#22D3EE",
    "#A3E635",
    "#F97316",
    "#6B7280", // Other
  ];

  return (
    <div className="space-y-8 ml-10">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-white">
          Tools Analytics Dashboard
        </h2>
      </div>

      {/* KPI CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-linear-to-r from-blue-600 to-blue-800 rounded-xl p-6 text-white">
          <div className="text-3xl font-bold">{tools.length}</div>
          <div className="text-blue-200">Total Tools</div>
        </div>

        <div className="bg-linear-to-r from-green-600 to-green-800 rounded-xl p-6 text-white">
          <div className="text-3xl font-bold">
            {(
              tools.reduce((sum, tool) => sum + (tool.rating || 0), 0) /
                tools.length || 0
            ).toFixed(2)}
          </div>
          <div className="text-green-200">Average Rating</div>
        </div>

        <div className="bg-linear-to-r from-purple-600 to-purple-800 rounded-xl p-6 text-white">
          <div className="text-3xl font-bold">
            {tools.filter((t) => t.featured).length}
          </div>
          <div className="text-purple-200">Featured Tools</div>
        </div>

        <div className="bg-linear-to-r from-pink-600 to-pink-800 rounded-xl p-6 text-white">
          <div className="text-3xl font-bold">
            {tools.reduce((sum, tool) => sum + (tool.reviews || 0), 0)}
          </div>
          <div className="text-pink-200">Total Reviews</div>
        </div>
      </div>

      {/* CATEGORY PIE */}
      <div className="bg-[#0A0E1A] border border-[#3B82F6] rounded-xl p-6">
        <h3 className="text-lg font-semibold text-white mb-4">
          Tools by Category (Top 9)
        </h3>

        <div className="flex items-start gap-4">
          <div className="w-1/2">
            <ResponsiveContainer width="100%" height={260}>
              <PieChart>
                <Pie
                  data={categoryData}
                  cx="50%"
                  cy="50%"
                  innerRadius={55}
                  outerRadius={90}
                  paddingAngle={3}
                  dataKey="value"
                  label={({ percent }) =>
                    percent > 0.05 ? `${(percent * 100).toFixed(0)}%` : ""
                  }
                  labelLine={false}
                >
                  {categoryData.map((_, index) => (
                    <Cell key={index} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#1F2937",
                    borderColor: "#3B82F6",
                    color: "white",
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="w-1/2 grid grid-cols-1 gap-2 content-start">
            {categoryData.map((entry, index) => (
              <div
                key={index}
                className="flex items-center gap-2 p-2 rounded-lg bg-[#111827]"
              >
                <div
                  className="w-2.5 h-2.5 rounded-full"
                  style={{
                    backgroundColor: COLORS[index % COLORS.length],
                  }}
                />
                <span className="text-[11px] text-gray-300 truncate flex-1">
                  {entry.name}
                </span>
                <span className="text-[11px] font-semibold text-white">
                  {entry.value}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ---- DO NOT CHANGED: TOOL GROWTH TREND ---- */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-[#0A0E1A] border border-[#3B82F6] rounded-xl p-6">
          <h3 className="text-lg font-semibold text-white mb-4">
            Tools Growth Trend
          </h3>

          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                <XAxis dataKey="month" stroke="#9CA3AF" />
                <YAxis stroke="#9CA3AF" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#1F2937",
                    borderColor: "#3B82F6",
                    color: "white",
                  }}
                />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="tools"
                  stroke="#8B5CF6"
                  strokeWidth={3}
                  dot={{ r: 4 }}
                  activeDot={{ r: 6 }}
                  name="Tools Added"
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminCharts;
