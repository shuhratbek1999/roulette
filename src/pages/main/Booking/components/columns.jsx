import React from "react";
import { Button, Space, Popconfirm, Tag, Select, Tooltip } from "antd";
import dayjs from "dayjs";
import {
  EditOutlined,
  DeleteOutlined,
  DollarOutlined,
  InfoCircleOutlined,
} from "@ant-design/icons";
import DeleteArr from "../../../../components/DeleteArr";

const { Option } = Select;

export const statusOptions = [
  { value: "new", label: "New", color: "blue" },
  { value: "active", label: "Active", color: "green" },
  { value: "archived", label: "Archived", color: "orange" },
];


export const getBookingColumns = (onEdit, refetch, onPayment) => [
  {
    title: "№",
    dataIndex: "index",
    width: "80px",
    key: "index",
    render: (_, __, i) => i + 1,
  },
  { title: "Client", dataIndex: "client_name", key: "client_name" },
  { title: "Company", dataIndex: "company_name", key: "company_name" },
  { title: "Room", dataIndex: "room_name", key: "room_name" },
  {
    title: "Start Date",
    dataIndex: "start_datetime",
    key: "start_datetime",
    render: (val) => new Date(val).toLocaleString(),
  },
  {
    title: "End Date",
    dataIndex: "end_datetime",
    key: "end_datetime",
    render: (val) => new Date(val).toLocaleString(),
  },
  {
    title: "Participants",
    dataIndex: "participants_count",
    key: "participants_count",
    width: 130,
  },
  {
    title: "Price",
    dataIndex: "price",
    key: "price",
    width: 200,
    render: (v) => v?.toLocaleString() + " UZS",
  },
  {
    title: "Prepayment",
    dataIndex: "pre_payment",
    key: "pre_payment",
    width: 200,
    render: (v) => v?.toLocaleString() + " UZS",
  },
  {
    title: "Remainder",
    dataIndex: "remainder",
    key: "remainder",
    width: 200,
    render: (v) => v?.toLocaleString() + " UZS",
  },
  {
    title: "Comment",
    dataIndex: ["comment"],
    key: "comment",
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
    title: "Status",
    dataIndex: "status",
    key: "status",
    width: 100,
    render: (value) => (
      <Tag
        style={{ fontSize: 13, padding: "2px 6px", borderRadius: 6, color: "green" }}
      >
        {value}
      </Tag>
    ),
  },
  // {
  //   title: "Created At",
  //   dataIndex: "createdAt",
  //   key: "createdAt",
  //   render: (val) => new Date(val).toLocaleDateString(),
  // },
  {
    title: "Actions",
    key: "actions",
    fixed: "right",
    width: 150,
    render: (_, record) => (
      <Space>
        <Tooltip title="Payment">
          <Button
            type="link"
            icon={<DollarOutlined />}
            onClick={() => onPayment(record)}
          />
        </Tooltip>

        <Tooltip title="Edit">
          <Button
            type="link"
            onClick={() => onEdit(record)}
            icon={<EditOutlined />}
          />
        </Tooltip>
        <DeleteArr
          id={record.id}
          url="/reservations/delete"
          refetch={refetch}
          title="Delete"
        />
      </Space>
    ),
  },
];
