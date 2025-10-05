import React from "react";
import { Button, Space, Popconfirm, Tag } from "antd";
import {
  EditOutlined,
  DeleteOutlined,
  DollarOutlined,
} from "@ant-design/icons";

export const getBookingColumns = (onEdit, onDelete, onPayment) => [
  { title: "Company", dataIndex: "company", key: "company" },
  { title: "Client", dataIndex: "client", key: "client" },
  { title: "Phone", dataIndex: "phone", key: "phone" },
  { title: "Hall", dataIndex: "room", key: "room" },
  { title: "Date", dataIndex: "date", key: "date" },
  { title: "Total", dataIndex: "total", key: "total" },
  { title: "Prepay", dataIndex: "prepay", key: "prepay" },
  { title: "Balance", dataIndex: "balance", key: "balance" },
  {
    title: "Actions",
    key: "actions",
    render: (_, record) => (
      <Space>
        {/* Edit */}
        <Button
          type="link"
          icon={<EditOutlined />}
          onClick={() => onEdit(record)}
        />

        {/* Delete */}
        <Popconfirm
          title="Delete this booking?"
          onConfirm={() => onDelete(record.id)}
          okText="Yes"
          cancelText="No"
        >
          <Button type="link" danger icon={<DeleteOutlined />} />
        </Popconfirm>

        {/* Payment */}
        <Button
          type="link"
          icon={<DollarOutlined />}
          onClick={() => onPayment(record)}
        ></Button>
      </Space>
    ),
  },
];

export const paymentColumns = [
  { title: "Date", dataIndex: "date", key: "date" },
  { title: "Amount", dataIndex: "amount", key: "amount" },
  { title: "Method", dataIndex: "method", key: "method" },
  {
    title: "Status",
    dataIndex: "status",
    key: "status",
    render: (v) => (
      <Tag color={v === "paid" ? "green" : "red"}>
        {v.toUpperCase()}
      </Tag>
    ),
  },
];
