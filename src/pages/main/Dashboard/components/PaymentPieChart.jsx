import React from "react";
import { Card } from "antd";
import { PieChart, Pie, Cell, Tooltip } from "recharts";

const pieData = [
  { name: "Оплачено", value: 15 },
  { name: "Частично", value: 7 },
  { name: "Долг", value: 5 },
];

const COLORS = ["#52c41a", "#faad14", "#ff4d4f"];

export default function PaymentPieChart() {
  return (
    <Card title="Статистика оплат (Pie)" style={{ outline: "none" }}>
      <PieChart width={400} height={300} style={{ outline: "none" }}>
        <Pie
          data={pieData}
          cx="50%"
          cy="50%"
          outerRadius={100}
          dataKey="value"
          label
          style={{ outline: "none" }}
        >
          {pieData.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
          ))}
        </Pie>
        <Tooltip />
      </PieChart>
    </Card>
  );
}
