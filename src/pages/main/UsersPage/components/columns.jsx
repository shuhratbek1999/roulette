import React from "react";
import { Button, Popconfirm, Space, Tag } from "antd";
import { EditOutlined, DeleteOutlined } from "@ant-design/icons";

const userColumns = ({ onEdit, onDelete }) => [
  {
    title: "№",
    key: "index",
    render: (_, __, index) => index + 1,
  },
  {
    title: "Name",
    dataIndex: "name",
    key: "name",
  },
  {
    title: "Login",
    dataIndex: "login",
    key: "login",
  },
  {
    title: "Password",
    dataIndex: "password",
    key: "password",
  },
  {
    title: "Role",
    dataIndex: "role",
    key: "role",
  },
  {
    title: "Status",
    dataIndex: "isActive",
    key: "isActive",
    render: (status) =>
      status ? (
        <Tag color="green">Active</Tag>
      ) : (
        <Tag color="red">Inactive</Tag>
      ),
  },
  {
    title: "Actions",
    key: "actions",
    render: (_, record) => (
      <Space>
        <Button
          type="link"
          onClick={() => onEdit(record)}
          icon={<EditOutlined />}
        />
        <Popconfirm
          title="Delete this user?"
          okText="Yes"
          cancelText="No"
          onConfirm={() => onDelete(record.id)}
        >
          <Button danger type="link" icon={<DeleteOutlined />} />
        </Popconfirm>
      </Space>
    ),
  },
];

export default userColumns;
