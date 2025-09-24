import React from "react";
import { Row, Col, Card, Statistic } from "antd";
import { ArrowUpOutlined, ArrowDownOutlined } from "@ant-design/icons";

const stats = {
  bookingsToday: 12,
  companies: 45,
  revenue: 12000000, // so'm
  debts: 5,
};

export default function StatsCards() {
  return (
    <Row gutter={16}>
      <Col span={6}>
        <Card>
          <Statistic
            title="Сегодняшние бронирования"
            value={stats.bookingsToday}
            valueStyle={{ color: "#3f8600" }}
            prefix={<ArrowUpOutlined />}
          />
        </Card>
      </Col>
      <Col span={6}>
        <Card>
          <Statistic
            title="Компании"
            value={stats.companies}
            valueStyle={{ color: "#1890ff" }}
          />
        </Card>
      </Col>
      <Col span={6}>
        <Card>
          <Statistic
            title="Общий доход"
            value={stats.revenue}
            precision={0}
            suffix=" so'm"
            valueStyle={{ color: "#faad14" }}
          />
        </Card>
      </Col>
      <Col span={6}>
        <Card>
          <Statistic
            title="Должники"
            value={stats.debts}
            valueStyle={{ color: "#ff4d4f" }}
            prefix={<ArrowDownOutlined />}
          />
        </Card>
      </Col>
    </Row>
  );
}
