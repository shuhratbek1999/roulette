import React from "react";
import { Card } from "antd";
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";

const COLORS = ["#52c41a", "#faad14", "#ff4d4f"];

export default function PaymentPieChart({ pieData }) {
  if (!pieData) return null;

  const data = [
    { name: "To‘langan", value: pieData.paid_count || 0 },
    { name: "Qisman to‘lov", value: pieData.partially_debtors_count || 0 },
    { name: "Qarzdor", value: pieData.full_debtors_count || 0 },
  ];

  return (
    <Card
      title="To‘lovlar statistikasi"
      bordered={false}
      style={{
        borderRadius: 16,
        boxShadow: "0 4px 20px rgba(0,0,0,0.05)",
      }}
    >
      <ResponsiveContainer width="100%" height={300}>
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            outerRadius={100}
            dataKey="value"
            label={({ name, value }) => `${name}: ${value}`}
          >
            {data.map((entry, index) => (
              <Cell key={index} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip />
        </PieChart>
      </ResponsiveContainer>
    </Card>
  );
}









// import React from "react";
// import { Card } from "antd";
// import { PieChart, Pie, Cell, Tooltip } from "recharts";

// const COLORS = ["#52c41a", "#faad14", "#ff4d4f"];

// export default function PaymentPieChart({ pieData }) {
//   if (!pieData) return null;

//   const data = [
//     { name: "To‘langan", value: pieData.paid_count || 0 },
//     { name: "Qisman to‘lov", value: pieData.partially_debtors_count || 0 },
//     { name: "Qarzdor", value: pieData.full_debtors_count || 0 },
//   ];

//   return (
//     <Card title="To‘lovlar statistikasi (Pie)">
//       <PieChart width={400} height={300}>
//         <Pie
//           data={data}
//           cx="50%"
//           cy="50%"
//           outerRadius={100}
//           dataKey="value"
//           label
//         >
//           {data.map((entry, index) => (
//             <Cell key={index} fill={COLORS[index % COLORS.length]} />
//           ))}
//         </Pie>
//         <Tooltip />
//       </PieChart>
//     </Card>
//   );
// }