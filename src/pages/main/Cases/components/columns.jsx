import React from "react";
import { Button, Space } from "antd";
import { EditOutlined, YoutubeOutlined } from "@ant-design/icons";
import Delete from "../../../../components/Delete";

const casesColumns = ({ onEdit, refetch, currentPage, pageSize }) => [
  {
    title: "№",
    key: "index",
    render: (_, __, index) => index + 1 + (currentPage - 1) * pageSize,
  },
  {
    title: "Title",
    dataIndex: "title",
    key: "title",
  },
  {
    title: "YouTube Link",
    dataIndex: "youtube_link",
    key: "youtube_link",
    render: (link) =>
      link ? (
        <div
          dangerouslySetInnerHTML={{ __html: link }}
          style={{ maxWidth: 600 }}
        />
      ) : (
        <YoutubeOutlined style={{ color: "red" }} />
      ),
  },
  {
    title: "Actions",
    key: "actions",
    fixed: "right",
    render: (_, record) => (
      <Space>
        <Button
          type="link"
          icon={<EditOutlined />}
          onClick={() => onEdit(record)}
        />
        <Delete id={record.id} url="/cases" refetch={refetch} />
      </Space>
    ),
  },
];

export default casesColumns;
