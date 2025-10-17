import React from "react";
import { Button, Space, Tag, Image } from "antd";
import { EditOutlined } from "@ant-design/icons";
import Delete from "../../../../components/Delete";

const useColumns = ({ onEdit, refetch, currentPage, pageSize }) => [
  {
    title: "№",
    key: "index",
    render: (_, __, index) => index + 1 + (currentPage - 1) * pageSize,
    width: 100
  },
  {
    title: "Logo",
    dataIndex: "logo",
    key: "logo",
    width: 200,
    render: (logo) =>
      logo ? (
        <Image
          src={`${import.meta.env.VITE_API_URL}${logo}`}
          alt="service logo"
          width={100}
          height={60}
          style={{ objectFit: "cover", borderRadius: 8 }}
        />
      ) : (
        <Tag color="red">No Image</Tag>
      ),
  },
  {
    title: "Title",
    dataIndex: "title",
    key: "title",
  },
  {
    title: "Actions",
    key: "actions",
    width: 150,
    fixed: "right",
    render: (_, record) => (
      <Space>
        <Button
          type="link"
          onClick={() => onEdit(record)}
          icon={<EditOutlined />}
        />
        <Delete id={record.id} url="/partners" refetch={refetch} />
      </Space>
    ),
  },
];

export default useColumns;
