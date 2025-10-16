import React from "react";
import { Card } from "antd";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

export default function RevenueBarChart({ barData }) {
  if (!barData) return null;

  const data = barData.map((item) => ({
    date: item.date,
    revenue: item.income,
  }));

  return (
    <Card
      title="Kunlik daromad"
      bordered={false}
      style={{
        borderRadius: 16,
        boxShadow: "0 4px 20px rgba(0,0,0,0.05)",
      }}
    >
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
          <XAxis dataKey="date" />
          <YAxis />
          <Tooltip />
          <Bar dataKey="revenue" fill="#1890ff" radius={[6, 6, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </Card>
  );
}









// import React from "react";
// import { Card } from "antd";
// import {
//   BarChart,
//   Bar,
//   XAxis,
//   YAxis,
//   CartesianGrid,
//   Tooltip,
//   Legend,
// } from "recharts";

// export default function RevenueBarChart({ barData }) {
//   if (!barData) return null;

//   const data = barData.map((item) => ({
//     date: item.date,
//     revenue: item.income,
//   }));

//   return (
//     <Card title="Kunlik daromad (Bar)">
//       <BarChart
//         width={500}
//         height={300}
//         data={data}
//         margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
//       >
//         <CartesianGrid strokeDasharray="3 3" />
//         <XAxis dataKey="date" />
//         <YAxis />
//         <Tooltip />
//         <Legend />
//         <Bar dataKey="revenue" fill="#1890ff" name="Daromad" />
//       </BarChart>
//     </Card>
//   );
// }