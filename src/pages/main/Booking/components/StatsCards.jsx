import React from "react";
import { Card, Row, Col, Statistic } from "antd";
import {
  DollarOutlined,
  CheckCircleOutlined,
  ClockCircleOutlined,
  CloseCircleOutlined,
} from "@ant-design/icons";

const StatsCards = ({ stats }) => {
  // default qiymatlar
  const defaultStats = {
    total: 0,
    paid: 0,
    pending: 0,
    cancelled: 0,
  };

  const data = { ...defaultStats, ...stats };

  const cards = [
    {
      title: "Общая сумма",
      value: data.total,
      icon: <DollarOutlined style={{ color: "#1890ff" }} />,
    },
    {
      title: "Оплачено",
      value: data.paid,
      icon: <CheckCircleOutlined style={{ color: "#52c41a" }} />,
    },
    {
      title: "В ожидании",
      value: data.pending,
      icon: <ClockCircleOutlined style={{ color: "#faad14" }} />,
    },
    {
      title: "Отменено",
      value: data.cancelled,
      icon: <CloseCircleOutlined style={{ color: "#ff4d4f" }} />,
    },
  ];

  return (
    <Row gutter={[16, 16]}>
      {cards.map((card, index) => (
        <Col xs={24} sm={12} md={6} key={index}>
          <Card className="stats-card" bordered={false}>
            <div className="stats-card-content">
              <div className="stats-card-icon">{card.icon}</div>
              <Statistic title={card.title} value={card.value} />
            </div>
          </Card>
        </Col>
      ))}
    </Row>
  );
};

export default StatsCards;
