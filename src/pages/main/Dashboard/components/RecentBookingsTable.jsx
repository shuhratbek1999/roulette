import React from "react";
import { Card, Table } from "antd";

const columns = [
  { title: "Компания", dataIndex: "company", key: "company" },
  { title: "Зал", dataIndex: "room", key: "room" },
  { title: "Дата", dataIndex: "date", key: "date" },
  { title: "Статус", dataIndex: "status", key: "status" },
];

const dataSource = [
  {
    key: "1",
    company: "Techno Group",
    room: "Building A - Room 3",
    date: "2025-09-02",
    status: "new",
  },
  {
    key: "2",
    company: "EduPro",
    room: "Building B - Room 1",
    date: "2025-09-02",
    status: "active",
  },
  {
    key: "3",
    company: "Smart Media",
    room: "Building A - Room 5",
    date: "2025-09-01",
    status: "arxiv",
  },
];

export default function RecentBookingsTable() {
  return (
    <Card title="Последние бронирования" className="mt-6">
      <Table
        dataSource={dataSource}
        columns={columns}
        pagination={{ pageSize: 5 }}
      />
    </Card>
  );
}
