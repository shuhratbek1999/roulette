import React from "react";
import { Button, Popconfirm, Image } from "antd";
import { DeleteOutlined, EditOutlined } from "@ant-design/icons";

const getTableColumns = ({ onEdit, onDelete }) => [
  {
    title: "№",
    key: "index",
    render: (_, __, index) => index + 1,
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
          width={40}
          height={40}
          style={{ objectFit: "cover", borderRadius: 8 }}
        />
      ) : (
        <Tag color="red">No Image</Tag>
      ),
  },
  // Title
  {
    title: "Title (UZ)",
    dataIndex: ["title", "uz"],
    key: "titleUz",
  },
  {
    title: "Title (RU)",
    dataIndex: ["title", "ru"],
    key: "titleRu",
  },
  {
    title: "Title (EN)",
    dataIndex: ["title", "en"],
    key: "titleEn",
  },
  // Description
  {
    title: "Description (UZ)",
    dataIndex: ["description", "uz"],
    key: "descriptionUz",
  },
  {
    title: "Description (RU)",
    dataIndex: ["description", "ru"],
    key: "descriptionRu",
  },
  {
    title: "Description (EN)",
    dataIndex: ["description", "en"],
    key: "descriptionEn",
  },
  // Body
  {
    title: "Body (UZ)",
    dataIndex: ["body", "uz"],
    key: "bodyUz",
    render: (text) => (
      <div
        style={{
          maxWidth: 250,
          whiteSpace: "nowrap",
          overflow: "hidden",
          textOverflow: "ellipsis",
        }}
        dangerouslySetInnerHTML={{ __html: text }}
      />
    ),
  },
  {
    title: "Body (RU)",
    dataIndex: ["body", "ru"],
    key: "bodyRu",
    render: (text) => (
      <div
        style={{
          maxWidth: 250,
          whiteSpace: "nowrap",
          overflow: "hidden",
          textOverflow: "ellipsis",
        }}
        dangerouslySetInnerHTML={{ __html: text }}
      />
    ),
  },
  {
    title: "Body (EN)",
    dataIndex: ["body", "en"],
    key: "bodyEn",
    render: (text) => (
      <div
        style={{
          maxWidth: 250,
          whiteSpace: "nowrap",
          overflow: "hidden",
          textOverflow: "ellipsis",
        }}
        dangerouslySetInnerHTML={{ __html: text }}
      />
    ),
  },
  {
    title: "Date",
    dataIndex: "date",
    key: "date",
  },
  {
    title: "Actions",
    key: "actions",
    render: (_, record) => (
      <div style={{ display: "flex" }}>
        <Button type="link" onClick={() => onEdit(record)}>
          <EditOutlined />
        </Button>
        <Popconfirm
          title="Do you want to delete this blog??"
          okText="Yes"
          cancelText="No"
          onConfirm={() => onDelete(record.id)}
        >
          <Button danger type="link">
            <DeleteOutlined />
          </Button>
        </Popconfirm>
      </div>
    ),
  },
];

export default getTableColumns;
