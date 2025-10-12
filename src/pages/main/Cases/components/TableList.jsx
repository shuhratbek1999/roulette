import React, { useState } from "react";
import { Table, Input } from "antd";
import { SearchOutlined } from "@ant-design/icons";
import casesColumns from "./columns";
import Get from "../../../../hooks/modules/getModule";

const TableList = ({ onEdit }) => {
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  return (
    <>
      <Input
        placeholder="Search YouTube link..."
        prefix={<SearchOutlined />}
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{ marginBottom: 16 }}
      />

      <Get name="cases" url="/cases" dataKey="result">
        {({ items, isDataLoading, refetch }) => {
          const filteredData = !search
            ? items
            : items.filter((u) =>
                u.youtube_link?.toLowerCase().includes(search.toLowerCase())
              );

          const columns = casesColumns({
            onEdit,
            refetch,
            currentPage,
            pageSize,
          });

          return (
            <Table
              rowKey="id"
              dataSource={filteredData}
              columns={columns}
              bordered
              loading={isDataLoading}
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
