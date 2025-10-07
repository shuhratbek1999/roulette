// src/components/LeadsColumns.jsx
import React from "react";
import { Tag, Button, Popconfirm, Space, Select } from "antd";
import { DeleteOutlined } from "@ant-design/icons";

const { Option } = Select;

export const statusOptions = [
  { value: "new", label: "Yangi", color: "blue" },
  { value: "pending", label: "Kutilmoqda", color: "orange" },
  { value: "approved", label: "Tasdiqlandi", color: "green" },
  { value: "rejected", label: "Rad etildi", color: "red" },
];

const LeadsColumns = ({ handleStatusChange, handleDelete }) => {
  return [
    {
      title: "№",
      key: "index",
      render: (_, __, index) => index + 1,
      width: 60,
    },
    {
      title: "Name",
      dataIndex: "name",
      key: "name",
    },
    {
      title: "Phone",
      dataIndex: "phone",
      key: "phone",
      width: 150,
    },
    {
      title: "Comment",
      dataIndex: "comment",
      key: "comment",
      ellipsis: true,
    },
    {
      title: "Status",
      dataIndex: "status",
      key: "status",
      render: (value, record) => {
        const current = statusOptions.find((s) => s.value === value);
        return (
          <Select
            value={value}
            bordered={false}
            suffixIcon={null}
            style={{
              width: "100%",
              boxShadow: "none",
              background: "transparent",
            }}
            dropdownStyle={{ borderRadius: 8 }}
            onChange={(newStatus) => handleStatusChange(record.id, newStatus)}
          >
            {statusOptions.map((s) => (
              <Option key={s.value} value={s.value}>
                <Tag
                  color={s.color}
                  style={{
                    fontSize: 13,
                    padding: "2px 6px",
                    borderRadius: 6,
                  }}
                >
                  {s.label}
                </Tag>
              </Option>
            ))}
          </Select>
        );
      },
    },
    {
      title: "Actions",
      key: "actions",
      width: 100,
      render: (_, record) => (
        <Space>
          <Popconfirm
            title="Haqiqatan ham o‘chirmoqchimisiz?"
            okText="Ha"
            cancelText="Yo‘q"
            onConfirm={() => handleDelete(record.id)}
          >
            <Button danger icon={<DeleteOutlined />} size="small" />
          </Popconfirm>
        </Space>
      ),
    },
  ];
};

export default LeadsColumns;
