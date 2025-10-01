import React from "react";
import { Table, Button, Popconfirm, Image } from "antd";
import { DeleteOutlined, EditOutlined } from "@ant-design/icons";

const CardList = ({ halls, onEdit, onDelete }) => {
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
          alt="hall"
          width={80}
          height={60}
          style={{ objectFit: "contain", borderRadius: 4 }}
        />
      ),
    },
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
    {
      title: "People",
      dataIndex: "capacity",
      key: "capacity",
      render: (text) => `${text}`,
    },
    {
      title: "Size",
      dataIndex: "size",
      key: "size",
      render: (text) => `${text} м2`,
    },
    {
      title: "Actions",
      key: "actions",
      render: (_, record) => (
        <>
          <Button type="link" onClick={() => onEdit(record)}>
            <EditOutlined />
          </Button>
          <Popconfirm
            title="Ushbu zalni o‘chirishni xohlaysizmi?"
            okText="Ha"
            cancelText="Yo‘q"
            onConfirm={() => onDelete(record.id)}
          >
            <Button danger type="link">
              <DeleteOutlined />
            </Button>
          </Popconfirm>
        </>
      ),
    },
  ];

  return (
    <Table
      rowKey="id"
      dataSource={halls}
      columns={columns}
      pagination={{ pageSize: 5 }}
      bordered
    />
  );
};

export default CardList;