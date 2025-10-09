import React, { useState } from "react";
import { Table, Input, message } from "antd";
import { SearchOutlined } from "@ant-design/icons";
import useColumns from "./columns";
import { usePost } from "../../../../hooks";
import Get from "../../../../hooks/modules/getModule";
import { useNavigate } from "react-router-dom";

const TableList = () => {
  const [search, setSearch] = useState("");
  const { mutate: sendRequest, isPending } = usePost();
  const navigate = useNavigate();

  const handleDelete = (id, refetch) => {
    sendRequest(
      { url: `/services/delete/${id}`, method: "delete" },
      {
        onSuccess: () => {
          message.success("Service deleted successfully");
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
        placeholder="Search service..."
        prefix={<SearchOutlined />}
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{ marginBottom: 16 }}
      />

      <Get name="services" url="/services/get" dataKey="result">
        {({ items, isDataLoading, isDataEmpty, refetch }) => {
          if (isDataLoading) return <p>Loading...</p>;
          if (isDataEmpty) return <p>No services found.</p>;

          const filteredData = !search
            ? items
            : items.filter(
                (u) =>
                  u.name_uz?.toLowerCase().includes(search.toLowerCase()) ||
                  u.name_ru?.toLowerCase().includes(search.toLowerCase()) ||
                  u.name_en?.toLowerCase().includes(search.toLowerCase())
              );

          const columns = useColumns({
            onEdit: (record) => navigate(`/main/services/edit/${record.id}`),
            onDelete: (id) => handleDelete(id, refetch),
            refetch,
          });

          return (
            <Table
              rowKey="id"
              dataSource={filteredData}
              columns={columns}
              pagination={{ pageSize: 5 }}
              bordered
              loading={isDataLoading || isPending}
            />
          );
        }}
      </Get>
    </>
  );
};

export default TableList;
