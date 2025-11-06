"use client";

import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

const data = [
  { month: "Jan", patients: 400 },
  { month: "Feb", patients: 600 },
  { month: "Mar", patients: 800 },
  { month: "Apr", patients: 700 },
  { month: "May", patients: 900 },
  { month: "Jun", patients: 1100 },
];

export default function AnalyticsPage() {
  return (
    <div className="text-center">
      <h1 className="text-3xl font-bold mb-6 text-blue-700">Healthcare Analytics</h1>
      <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
        Real-time patient flow and healthcare service insights across regions.
      </p>

      <div className="w-full h-96 bg-white shadow-md rounded-2xl p-6">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
            <Line type="monotone" dataKey="patients" stroke="#2563eb" strokeWidth={3} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
