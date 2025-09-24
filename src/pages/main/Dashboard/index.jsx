// src/pages/Dashboard/Dashboard.jsx
import React from "react";
import { Row, Col, Space } from "antd";
import StatsCards from "./components/StatsCards";
import PaymentPieChart from "./components/PaymentPieChart";
import RevenueBarChart from "./components/RevenueBarChart";
import RecentBookingsTable from "./components/RecentBookingsTable";

export default function Dashboard() {
  return (
    <div className="p-4">
      <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
        <StatsCards />

        <Row gutter={16} className="mt-6">
          <Col span={12}>
            <PaymentPieChart />
          </Col>
          <Col span={12}>
            <RevenueBarChart />
          </Col>
        </Row>

        <RecentBookingsTable />
      </div>
    </div>
  );
}
