import React from "react";
import { Button, Space, Typography } from "antd";
import { EditOutlined, YoutubeOutlined } from "@ant-design/icons";
import Delete from "../../../../components/Delete";

const { Text } = Typography;

const userColumns = ({ onEdit, onDelete, refetch }) => [
  {
    title: "№",
    key: "index",
    render: (_, __, index) => index + 1,
  },
  {
    title: "YouTube Link",
    dataIndex: "youtube_link",
    key: "youtube_link",
    render: (text) => (
      <a href={text} target="_blank" rel="noreferrer">
        <YoutubeOutlined style={{ color: "red", marginRight: 5 }} />
        <Text ellipsis style={{ maxWidth: 200 }}>
          {text}
        </Text>
      </a>
    ),
  },
  {
    title: "Actions",
    key: "actions",
    render: (_, record) => (
      <Space>
        <Button
          type="link"
          icon={<EditOutlined />}
          onClick={() => onEdit(record)}
        />
        <Delete id={record.id} url="/reviews/delete" refetch={refetch} />
      </Space>
    ),
  },
];

export default userColumns;
