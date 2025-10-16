import React, { useEffect, useState } from "react";
import { Row, Col, message, Spin } from "antd";
import StatsCards from "./components/StatsCards";
import PaymentPieChart from "./components/PaymentPieChart";
import RevenueBarChart from "./components/RevenueBarChart";
import LastBookingsTable from "./components/LastBookingsTable";
import { api } from "../../../services/api";
import "./index.style.scss";

export default function Dashboard() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchDashboardData = async () => {
    try {
      const token = localStorage.getItem("token");
      const res = await api.get("/dashboard", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setData(res.data.result);
    } catch (err) {
      console.error("Dashboard error:", err);
      message.error("Ma'lumotlarni yuklashda xatolik!");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  if (loading) {
    return (
      <div className="dashboard__loading">
        <Spin size="large" />
      </div>
    );
  }

  return (
    <div className="dashboard__wrapper">
      <Row gutter={[20, 20]} style={{ width: "100%" }}>
        <StatsCards
          bookings={data?.bookings_count}
          companies={data?.clients_count}
          revenue={data?.total_income_amount}
          debts={data?.debtors_count}
        />
      </Row>

      <Row gutter={[20, 20]} className="dashboard__charts">
        <Col xs={24} lg={12}>
          <PaymentPieChart pieData={data?.pie} />
        </Col>
        <Col xs={24} lg={12}>
          <RevenueBarChart barData={data?.bar} />
        </Col>
      </Row>

      <div className="dashboard__table">
        <LastBookingsTable data={data} />
      </div>
    </div>
  );
}












// import React, { useEffect, useState } from "react";
// import { Row, Col, message, Spin } from "antd";
// import StatsCards from "./components/StatsCards";
// import PaymentPieChart from "./components/PaymentPieChart";
// import RevenueBarChart from "./components/RevenueBarChart";
// import LastBookingsTable from "./components/LastBookingsTable";
// import { api } from "../../../services/api";

// export default function Dashboard() {
//   const [data, setData] = useState(null);
//   const [loading, setLoading] = useState(true);

//   const fetchDashboardData = async () => {
//     try {
//       const token = localStorage.getItem("token");
//       const res = await api.get("/dashboard", {
//         headers: { Authorization: `Bearer ${token}` },
//       });
//       setData(res.data.result);
//     } catch (err) {
//       console.error("Dashboard error:", err);
//       message.error("Ma'lumotlarni yuklashda xatolik!");
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchDashboardData();
//   }, []);

//   if (loading) {
//     return (
//       <div className="flex items-center justify-center h-[80vh]">
//         <Spin size="large" />
//       </div>
//     );
//   }

//   return (
//     <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
//       <Row gutter={[16, 16]}>
//         <StatsCards
//           bookings={data?.bookings_count}
//           companies={data?.clients_count}
//           revenue={data?.total_income_amount}
//           debts={data?.debtors_count}
//         />
//       </Row>

//       <Row gutter={[16, 16]} className="mt-6">
//         <Col span={12}>
//           <PaymentPieChart pieData={data?.pie} />
//         </Col>
//         <Col span={12}>
//           <RevenueBarChart barData={data?.bar} />
//         </Col>
//       </Row>

//       <LastBookingsTable data={data} />
//     </div>
//   );
// }
