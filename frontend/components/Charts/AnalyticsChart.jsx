"use client";

import React from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";

const data = [
  { name: "Feb", value: 125000 },
  { name: "Mar", value: 130000 },
  { name: "Apr", value: 150000 },
  { name: "May", value: 135000 },
  { name: "Jun", value: 145000 },
  { name: "Jul", value: 155000 },
  { name: "Aug", value: 68000 },
];

const peakIndex = data.findIndex(
  (d) => d.value === Math.max(...data.map((i) => i.value))
);

const formatValue = (v) => `${Math.round(v / 1000)}K`;

const renderColoredLine = ({ x1, y1, x2, y2, index }) => {
  let stroke = "#8B5CF6";
  if (index < 2) stroke = "#3B82F6";
  if (index === peakIndex) stroke = "#F97316";
  if (index > peakIndex) stroke = "#EF4444";
  return (
    <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={stroke} strokeWidth={3} />
  );
};

export default function AnalyticsChart() {
  return (
    <div className="bg-[#0A0E1A] p-2 rounded-xl w-full max-w-5xl shadow-2xl">
      <div className="flex justify-end items-center mb-1 text-green-400 font-semibold text-sm">
        ↗ TRENDING UP
      </div>

      <div style={{ height: 260 }}>
        <ResponsiveContainer>
          <LineChart data={data}>
            <CartesianGrid
              stroke="#2A2B31"
              strokeDasharray="0"
              vertical
              horizontal
            />
            <XAxis
              dataKey="name"
              tick={({ x, y, payload, index }) => (
                <g>
                  <text
                    x={x}
                    y={y - 12}
                    textAnchor="middle"
                    fill="#F9FAFB"
                    fontSize={14}
                    fontWeight={600}
                  >
                    {formatValue(data[index].value)}
                  </text>
                  <text
                    x={x}
                    y={y + 14}
                    textAnchor="middle"
                    fill="#9CA3AF"
                    fontSize={13}
                  >
                    {payload.value}
                  </text>
                </g>
              )}
            />
            <YAxis hide domain={["auto", "auto"]} />
            <Tooltip
              contentStyle={{
                backgroundColor: "#111827",
                borderRadius: "6px",
                border: "none",
                color: "#F9FAFB",
              }}
              formatter={(v) => formatValue(v)}
            />
            <Line
              dataKey="value"
              dot={false}
              strokeWidth={3}
              isAnimationActive={false}
              element={renderColoredLine}
            />
            <Line
              dataKey="value"
              stroke="none"
              dot={({ cx, cy, index }) =>
                index === peakIndex ? (
                  <g>
                    <circle cx={cx} cy={cy} r={4} fill="#FFFFFF" />
                    <text
                      x={cx + 8}
                      y={cy + 22}
                      fill="#F97316"
                      fontWeight={700}
                      fontSize={13}
                    >
                      PEAK!
                    </text>
                  </g>
                ) : null
              }
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
