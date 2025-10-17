import React from "react";
import { Tag, Select } from "antd";
import Delete from "../../../components/Delete";
import dayjs from "dayjs";

const { Option } = Select;

export const statusOptions = [
  { value: "new", label: "New", color: "blue" },
  { value: "called", label: "Called", color: "green" },
  { value: "rejected", label: "Rejected", color: "red" },
  { value: "waiting", label: "Waiting", color: "orange" },
];

const useColumns = ({ handleStatusChange, refetch }) => [
  {
    title: "№",
    key: "index",
    render: (_, __, index) => index + 1,
    width: 60,
  },
  {
    title: "Full name",
    dataIndex: "full_name",
    key: "full_name",
    width: 200,
  },
  {
    title: "Age",
    dataIndex: "age",
    key: "age",
    width: 90,
    sorter: (a, b) => a.age - b.age,
  },
  {
    title: "Phone",
    dataIndex: "phone",
    key: "phone",
    width: 180,
  },
  {
    title: "City",
    dataIndex: "city",
    key: "city",
    width: 150,
  },
  {
    title: "Comment",
    dataIndex: "comment",
    key: "comment",
    ellipsis: true,
    width: 200,
  },
  {
    title: "Files",
    dataIndex: `files`,
    key: `files`,
    width: 150,
    render: (files) =>
      files && files.length > 0 ? (
        <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
          {files.map((f, idx) => (
            <a
              key={idx}
              href={`${import.meta.env.VITE_API_URL}${f.link}`}
              target="_blank"
              rel="noreferrer"
              style={{ color: "#1677ff" }}
            >
              {idx + 1}. {f.type}
            </a>
          ))}
        </div>
        
      ) : (
        "-"
      ),
  },
  {
    title: "Created At",
    dataIndex: "createdAt",
    key: "createdAt",
    render: (date) => dayjs(date).format("YYYY-MM-DD HH:mm"),
  },
  {
    title: "Status",
    dataIndex: "status",
    key: "status",
    width: 150,
    render: (value, record) => (
      <Select
        value={value}
        bordered={false}
        suffixIcon={null}
        style={{ width: "100%" }}
        dropdownStyle={{ borderRadius: 8 }}
        onChange={(newStatus) => handleStatusChange(record.id, newStatus)}
      >
        {statusOptions.map((s) => (
          <Option key={s.value} value={s.value}>
            <Tag
              color={s.color}
              style={{ fontSize: 13, padding: "2px 6px", borderRadius: 6 }}
            >
              {s.label}
            </Tag>
          </Option>
        ))}
      </Select>
    ),
  },
  {
    title: "Actions",
    key: "actions",
    width: 100,
    fixed: "right",
    render: (_, record) => (
      <Delete id={record.id} url="/vacancy-leads" refetch={refetch} />
    ),
  },
];

export default useColumns;
