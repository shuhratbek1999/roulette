import React from "react";
import { Table, Button, Space } from "antd";
import { DeleteOutlined, EditOutlined } from "@ant-design/icons";

export default function RoomsTable({ data, onEdit, onDelete }) {
  const columns = [
    { title: "№", dataIndex: "id", key: "id" },
    { title: "Название", dataIndex: "name", key: "name" },
    { title: "Вместимость", dataIndex: "capacity", key: "capacity" },
    { title: "Адрес", dataIndex: "building", key: "building" },
    {
      title: "Действия",
      key: "actions",
      render: (_, record) => (
        <Space>
          <Button type="link" onClick={() => onEdit(record)}>
            <EditOutlined />
          </Button>
          <Button danger type="link" onClick={() => onDelete(record.id)}>
            <DeleteOutlined />
          </Button>
        </Space>
      ),
    },
  ];

  return (
    <Table
      dataSource={data}
      columns={columns}
      rowKey="id"
      pagination={{ pageSize: 5 }}
    />
  );
}
