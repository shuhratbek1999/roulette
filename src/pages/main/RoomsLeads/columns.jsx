import React from "react";
import { Tag, Select } from "antd";
import Delete from "../../../components/Delete";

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
    title: "Name",
    dataIndex: "name",
    key: "name",
  },
  {
    title: "Phone",
    dataIndex: "phone",
    key: "phone",
    width: 150,
  },
  {
    title: "Company",
    dataIndex: "company",
    key: "company",
  },
  {
    title: "Date",
    dataIndex: "date",
    key: "date",
  },
  {
    title: "Time",
    key: "time",
    render: (_, record) => (
      <span>
        {record.startTime} - {record.endTime}
      </span>
    ),
  },
  {
    title: "Room type",
    dataIndex: "roomType",
    key: "roomType",
  },
  {
    title: "People",
    dataIndex: "participants",
    key: "participants",
    align: "center",
    width: 100,
  },
  {
    title: "Duration",
    dataIndex: "duration",
    key: "duration",
    align: "center",
    render: (v) => `${v} soat`,
  },
  {
    title: "Comment",
    dataIndex: "comment",
    key: "comment",
    ellipsis: true,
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
    render: (_, record) => (
      <Delete id={record.id} url="/leads" refetch={refetch} />
    ),
  },
];

export default useColumns;
