import React from "react";
import { Card } from "antd";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from "recharts";

const barData = [
  { date: "01.09", revenue: 3500000 },
  { date: "02.09", revenue: 2800000 },
  { date: "03.09", revenue: 4200000 },
  { date: "04.09", revenue: 3100000 },
];

export default function RevenueBarChart() {
  return (
    <Card title="Доход по дням (Bar)">
      <BarChart
        width={500}
        height={300}
        data={barData}
        margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
      >
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="date" />
        <YAxis />
        <Tooltip />
        <Legend />
        <Bar dataKey="revenue" fill="#1890ff" />
      </BarChart>
    </Card>
  );
}
