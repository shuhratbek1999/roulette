import React from "react";
import { Table, Button, Popconfirm, Image } from "antd";
import { DeleteOutlined, EditOutlined } from "@ant-design/icons";

const BlogList = ({ blogs, onEdit, onDelete }) => {
  const columns = [
    {
      title: "№",
      key: "index",
      render: (_, __, index) => index + 1,
    },
    {
      title: "Image",
      dataIndex: "image",
      key: "image",
      render: (text) => (
        <Image
          src={text}
          alt="blog"
          width={80}
          height={60}
          style={{ objectFit: "cover", borderRadius: 4 }}
        />
      ),
    },

    // Uzbek tilidagi ma'lumotlar
    {
      title: "Title (UZ)",
      dataIndex: ["title", "uz"],
      key: "titleUz",
    },
    {
      title: "Description (UZ)",
      dataIndex: ["description", "uz"],
      key: "descriptionUz",
    },
    {
      title: "Body (UZ)",
      dataIndex: ["body", "uz"],
      key: "bodyUz",
      render: (text) => <div style={{ maxWidth: 200 }}>{text}</div>,
    },

    // Rus tilidagi ma'lumotlar
    {
      title: "Title (RU)",
      dataIndex: ["title", "ru"],
      key: "titleRu",
    },
    {
      title: "Description (RU)",
      dataIndex: ["description", "ru"],
      key: "descriptionRu",
    },
    {
      title: "Body (RU)",
      dataIndex: ["body", "ru"],
      key: "bodyRu",
      render: (text) => <div style={{ maxWidth: 200 }}>{text}</div>,
    },

    // Ingliz tilidagi ma'lumotlar
    {
      title: "Title (EN)",
      dataIndex: ["title", "en"],
      key: "titleEn",
    },
    {
      title: "Description (EN)",
      dataIndex: ["description", "en"],
      key: "descriptionEn",
    },
    {
      title: "Body (EN)",
      dataIndex: ["body", "en"],
      key: "bodyEn",
      render: (text) => <div style={{ maxWidth: 200 }}>{text}</div>,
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
        <div style={{ display: "flex",  }}>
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

  return (
    <Table
      rowKey="id"
      dataSource={blogs}
      columns={columns}
      pagination={{ pageSize: 5 }}
      bordered
      scroll={{ x: true }}
    />
  );
};

export default BlogList;