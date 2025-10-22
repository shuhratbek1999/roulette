import React from "react";
import { Button, Popconfirm, Space, Tag } from "antd";
import { EditOutlined, DeleteOutlined } from "@ant-design/icons";
import Delete from "../../../../components/Delete";

const reviewsColumns = ({ onEdit, refetch, currentPage, pageSize }) => [
  {
    title: "№",
    key: "index",
    render: (_, __, index) => index + 1 + (currentPage - 1) * pageSize,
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
    title: "Role",
    dataIndex: "role",
    key: "role",
  },
  {
    title: "Status",
    dataIndex: "status",
    key: "status",
    render: (status) =>
      status === "available" ? (
        <Tag color="green">Available</Tag>
      ) : (
        <Tag color="red">Blocked</Tag>
      ),
  },
  {
    title: "Actions",
    key: "actions",
    fixed: "right",
    render: (_, record) => (
      <Space>
        {/* Edit button */}
        <Button
          type="link"
          onClick={() => onEdit(record)}
          icon={<EditOutlined />}
        />

        <Delete id={record.id} url="/users/delete" refetch={refetch} />
      </Space>
    ),
  },
];

export default reviewsColumns;
