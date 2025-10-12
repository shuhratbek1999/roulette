import React, { useState } from "react";
import { Table, Input, message } from "antd";
import { SearchOutlined } from "@ant-design/icons";
import userColumns from "./columns";
import { usePost } from "../../../../hooks";
import Get from "../../../../hooks/modules/getModule";
import { useNavigate } from "react-router-dom";

const TableList = ({ onEdit }) => {
  const [search, setSearch] = useState("");
  const { mutate: sendRequest, isPending } = usePost();
  const navigate = useNavigate();
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  const handleDelete = (id, refetch) => {
    sendRequest(
      { url: `/users/delete/${id}`, method: "delete" },
      {
        onSuccess: () => {
          message.success("User deleted successfully");
          refetch();
        },
        onError: (err) => {
          message.error(err?.response?.data?.message || "Delete failed");
        },
      }
    );
  };

  return (
    <>
      <Input
        placeholder="Search user..."
        prefix={<SearchOutlined />}
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{ marginBottom: 16 }}
      />

      <Get name="users" url="/users/all" dataKey="result">
        {({ items, isDataLoading, isDataEmpty, refetch }) => {
          if (isDataLoading) return <p>Loading...</p>;
          if (isDataEmpty) return <p>No users found.</p>;

          const filteredData = !search
            ? items
            : items.filter((u) =>
                u.name?.toLowerCase().includes(search.toLowerCase())
              );

          const columns = userColumns({
            onEdit: (record) => navigate(`/main/users/edit/${record.id}`),
            onDelete: (id) => handleDelete(id, refetch),
            currentPage,
            pageSize,
          });

          return (
            <Table
              rowKey="id"
              dataSource={items}
              columns={columns}
              bordered
              loading={isDataLoading || isPending}
              pagination={{
                current: currentPage,
                pageSize,
                total: filteredData.length,
                onChange: (page, size) => {
                  setCurrentPage(page);
                  setPageSize(size);
                },
              }}
            />
          );
        }}
      </Get>
    </>
  );
};

export default TableList;
