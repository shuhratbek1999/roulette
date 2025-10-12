import React from "react";
import { Button, Image, Space } from "antd";
import { EditOutlined } from "@ant-design/icons";
import Delete from "../../../../components/Delete";

const getTableColumns = ({ onEdit, refetch, currentPage, pageSize }) => [
  {
    title: "№",
    key: "index",
    render: (_, __, index) => index + 1 + (currentPage - 1) * pageSize,
  },
  {
    title: "Image",
    dataIndex: "preview",
    key: "preview",
    render: (preview) =>
      preview ? (
        <Image
          src={`${import.meta.env.VITE_API_URL}${preview}`}
          alt="service preview"
          width={100}
          height={60}
          style={{ objectFit: "cover", borderRadius: 8 }}
        />
      ) : (
        <Tag color="red">No Image</Tag>
      ),
  },
  // Name
  {
    title: "Name (UZ)",
    dataIndex: ["name_uz"],
    key: "name_uz",
    width: "300px",
  },
  {
    title: "Name (RU)",
    dataIndex: ["name_ru"],
    key: "name_ru",
    width: "300px",
  },
  {
    title: "Name (EN)",
    dataIndex: ["name_en"],
    key: "name_en",
    width: "300px",
  },
  // Content
  {
    title: "Content (UZ)",
    dataIndex: ["content_uz"],
    key: "content_uz",
    render: (text) => (
      <div
        style={{
          maxWidth: 250,
          whiteSpace: "nowrap",
          overflow: "hidden",
          textOverflow: "ellipsis",
        }}
        title={text?.replace(/<[^>]+>/g, "")}
      >
        {text?.replace(/<[^>]+>/g, "")}
      </div>
    ),
  },
  {
    title: "Content (RU)",
    dataIndex: ["content_ru"],
    key: "content_ru",
    render: (text) => (
      <div
        style={{
          maxWidth: 250,
          whiteSpace: "nowrap",
          overflow: "hidden",
          textOverflow: "ellipsis",
        }}
        title={text?.replace(/<[^>]+>/g, "")}
      >
        {text?.replace(/<[^>]+>/g, "")}
      </div>
    ),
  },
  {
    title: "Content (EN)",
    dataIndex: ["content_en"],
    key: "content_en",
    render: (text) => (
      <div
        style={{
          maxWidth: 250,
          whiteSpace: "nowrap",
          overflow: "hidden",
          textOverflow: "ellipsis",
        }}
        title={text?.replace(/<[^>]+>/g, "")}
      >
        {text?.replace(/<[^>]+>/g, "")}
      </div>
    ),
  },
  {
    title: "Date",
    dataIndex: "createdAt",
    key: "createdAt",
    width: "350px",
    whiteSpace: "nowrap",
    render: (date) => {
      if (!date) return "-";
      const d = new Date(date);
      const year = d.getFullYear();
      const month = String(d.getMonth() + 1).padStart(2, "0");
      const day = String(d.getDate()).padStart(2, "0");
      return `${year}-${month}-${day}`;
    },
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
        <Delete id={record.id} url="/blogs" refetch={refetch} />
      </Space>
    ),
  },
];

export default getTableColumns;
