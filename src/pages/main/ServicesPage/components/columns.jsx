import React from "react";
import { Button, Space, Tag, Image } from "antd";
import { EditOutlined } from "@ant-design/icons";
import Delete from "../../../../components/Delete";

const useColumns = ({ onEdit, onDelete, refetch }) => [
  {
    title: "№",
    key: "index",
    render: (_, __, index) => index + 1,
  },
  {
    title: "Icon",
    dataIndex: "icon",
    key: "icon",
    render: (icon) =>
      icon ? (
        <Image
          src={`${import.meta.env.VITE_API_URL}${icon}`}
          alt="service icon"
          width={40}
          height={40}
          style={{ objectFit: "cover", borderRadius: 8 }}
        />
      ) : (
        <Tag color="red">No Image</Tag>
      ),
  },
  {
    title: "Name (UZ)",
    dataIndex: "name_uz",
    key: "name_uz",
  },
  {
    title: "Name (RU)",
    dataIndex: "name_ru",
    key: "name_ru",
  },
  {
    title: "Name (EN)",
    dataIndex: "name_en",
    key: "name_en",
  },
  {
    title: "Actions",
    key: "actions",
    fixed: "right",
    fixed: "right",
    render: (_, record) => (
      <Space>
        <Button
          type="link"
          onClick={() => onEdit(record)}
          icon={<EditOutlined />}
        />
        <Delete id={record.id} url="/services/delete" refetch={refetch} />
      </Space>
    ),
  },
];

export default useColumns;
