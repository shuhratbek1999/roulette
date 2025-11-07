import React from "react";
import { Tag, Tooltip, Space, Button } from "antd";
import { DollarOutlined, EditOutlined } from "@ant-design/icons";
import dayjs from "dayjs";
import DeleteArr from "../../../../components/DeleteArr";

export const getBookingColumns = (onEdit, refetch, onPayment) => [
  {
    title: "№",
    dataIndex: "index",
    width: "80px",
    key: "index",
    render: (_, __, i) => i + 1,
  },
  {
    title: "Start Date",
    dataIndex: "start_datetime",
    key: "start_datetime",
    width: 200,
    sorter: (a, b) => new Date(a.start_datetime) - new Date(b.start_datetime),
    render: (val) => dayjs(val).format("DD.MM.YYYY"),
  },
  {
    title: "Week Days",
    key: "weekDays",
    width: 250,
    render: (_, record) => {
      const startDate = dayjs(record.start_datetime);
      const endDate = dayjs(record.end_datetime);

      const weekDays = {
        0: "Yakshanba",
        1: "Dushanba",
        2: "Seshanba",
        3: "Chorshanba",
        4: "Payshanba",
        5: "Juma",
        6: "Shanba",
      };

      const startDay = weekDays[startDate.day()];
      const endDay = weekDays[endDate.day()];

      return startDate.isSame(endDate, "day")
        ? startDay
        : `${startDay} - ${endDay}`;
    },
  },
  { 
    title: "Client", 
    dataIndex: 
    "client_name", 
    key: "client_name", 
    width: 200,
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
    title: "Company",
    dataIndex: "company_name",
    key: "company_name",
    width: 200,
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
  { title: "Room", dataIndex: "room_name", key: "room_name", width: 200 },
  {
    title: "Start Hour",
    dataIndex: "start_datetime",
    key: "start_hour",
    width: 120,
    render: (val) => dayjs(val).format("HH:mm"),
  },
  {
    title: "End Hour",
    dataIndex: "end_datetime",
    key: "end_hour",
    width: 120,
    render: (val) => dayjs(val).format("HH:mm"),
  },
  {
    title: "Duration",
    dataIndex: "duration",
    key: "duration",
    width: 150,
    render: (val) => {
      if (!val) return "0 hours";
      const days = Math.floor(val / 24);
      const remainingHours = val % 24;

      return days > 0
        ? `${days} day - ${remainingHours} hours`
        : `${val} hours`;
    },
  },
  {
    title: "People",
    dataIndex: "participants_count",
    key: "participants_count",
    width: 130,
    render: (v) => (v ? v.toLocaleString() + " kishi" : "-"),
  },
  {
    title: "Price",
    dataIndex: "price",
    key: "price",
    width: 200,
    render: (v) => (v ? v.toLocaleString() + " UZS" : "-"),
  },
  {
    title: "Prepayment",
    dataIndex: "pre_payment",
    key: "pre_payment",
    width: 200,
    render: (v) => (v ? v.toLocaleString() + " UZS" : "-"),
  },
  {
    title: "Remainder",
    dataIndex: "remainder",
    key: "remainder",
    width: 200,
    render: (v) => (v ? v.toLocaleString() + " UZS" : "-"),
  },
  {
    title: "Comment",
    dataIndex: ["comment"],
    key: "comment",
    width: 200,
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
        style={{
          fontSize: 13,
          padding: "2px 6px",
          borderRadius: 6,
          color: "green",
        }}
      >
        {value}
      </Tag>
    ),
  },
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
        />
      </Space>
    ),
  },
];
