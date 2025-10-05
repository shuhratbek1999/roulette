import React, { useState, useMemo } from "react";
import { Table, Input } from "antd";
import { SearchOutlined } from "@ant-design/icons";
import userColumns from "./columns";

const TableList = ({ users, onEdit, onDelete }) => {
  const [search, setSearch] = useState("");

  const filteredData = useMemo(() => {
    if (!search) return users;
    return users.filter((u) =>
      u.name.toLowerCase().includes(search.toLowerCase())
    );
  }, [search, users]);

  const columns = userColumns({ onEdit, onDelete });

  return (
    <>
      <Input
        placeholder="Search user..."
        prefix={<SearchOutlined />}
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{ marginBottom: 16 }}
      />

      <Table
        rowKey="id"
        dataSource={filteredData}
        columns={columns}
        pagination={{ pageSize: 5 }}
        bordered
      />
    </>
  );
};

export default TableList;
