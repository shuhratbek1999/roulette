import React from "react";
import { Button, Space } from "antd";
import { EditOutlined, YoutubeOutlined } from "@ant-design/icons";
import Delete from "../../../../components/Delete";

const useColumns = ({ onEdit, refetch, currentPage, pageSize }) => [
  {
    title: "№",
    key: "index",
    render: (_, __, index) => index + 1 + (currentPage - 1) * pageSize,
  },
  {
    title: "Title",
    dataIndex: "name",
    key: "name",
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
        <Delete id={record.id} url="/room-types" refetch={refetch} />
      </Space>
    ),
  },
];

export default useColumns;
