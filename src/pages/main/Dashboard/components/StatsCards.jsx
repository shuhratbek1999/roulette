import React from "react";
import { Card, Statistic, Row, Col } from "antd";
import {
  ArrowUpOutlined,
  ArrowDownOutlined,
  BankOutlined,
  DollarOutlined,
  TeamOutlined,
  CalendarOutlined,
} from "@ant-design/icons";

export default function StatsCards({ bookings, companies, revenue, debts }) {
  const cards = [
    {
      title: "Bugungi bronlar",
      value: bookings,
      color: "#1677ff",
      icon: <CalendarOutlined />,
    },
    {
      title: "Kompaniyalar",
      value: companies,
      color: "#52c41a",
      icon: <TeamOutlined />,
    },
    {
      title: "Umumiy daromad",
      value: revenue,
      suffix: " so‘m",
      color: "#faad14",
      icon: <DollarOutlined />,
    },
    {
      title: "Qarzdor kompaniyalar",
      value: debts,
      color: "#ff4d4f",
      icon: <BankOutlined />,
    },
  ];

  return (
    <Row gutter={[20, 20]} style={{ width: "100%", margin: "0px" }}>
      {cards.map((item, index) => (
        <Col xs={24} sm={12} lg={6} key={index} style={{ width: "100%", margin: "0px" }}>
          <Card className="stats-card" style={{ width: "100%" }}>
            <div className="stats-card__icon" style={{ color: item.color }}>
              {item.icon}
              {item.title}
            </div>
            <Statistic
              value={item.value}
              suffix={item.suffix}
              valueStyle={{ color: item.color }}
            />
          </Card>
        </Col>
      ))}
    </Row>
  );
}
