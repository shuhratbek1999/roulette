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
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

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
            refetch,
            currentPage,
            pageSize,
          });

          return (
            <Table
              rowKey="id"
              dataSource={filteredData}
              columns={columns}
              pagination={{
                current: currentPage,
                pageSize,
                total: filteredData.length,

                onChange: (page, size) => {
                  setCurrentPage(page);
                  setPageSize(size);
                },
              }}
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
