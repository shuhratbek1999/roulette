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

const useColumns = ({ handleStatusChange, refetch, currentPage, pageSize }) => [
  {
    title: "№",
    key: "index",
    render: (_, __, index) => index + 1 + (currentPage - 1) * pageSize,
    width: 60,
  },
  {
    title: "Ism",
    dataIndex: "name",
    key: "name",
    width: 200,
  },
  {
    title: "Telefon",
    dataIndex: "phone",
    key: "phone",
    width: 250,
  },
  {
    title: "Xabar",
    dataIndex: "message",
    key: "message",
    width: 400,
    ellipsis: true,
  },
  {
    title: "Holat",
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
      <Delete id={record.id} url="/callbacks" refetch={refetch} />
    ),
  },
];

export default useColumns;
