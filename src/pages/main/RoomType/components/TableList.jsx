import React, { useState } from "react";
import { Table, Input } from "antd";
import { SearchOutlined } from "@ant-design/icons";
import useColumns from "./columns";
import Get from "../../../../hooks/modules/getModule";

const TableList = ({ onEdit }) => {
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  return (
    <>
      {/*<Input*/}
      {/*  placeholder="Search Hall..."*/}
      {/*  prefix={<SearchOutlined />}*/}
      {/*  value={search}*/}
      {/*  onChange={(e) => setSearch(e.target.value)}*/}
      {/*  style={{ marginBottom: 16 }}*/}
      {/*/>*/}

      <Get name="room-types" url="/room-types" dataKey="result">
        {({ items, isDataLoading, refetch }) => {
          const filteredData = !search
            ? items
            : items.filter((u) =>
                u.name?.toLowerCase().includes(search.toLowerCase())
              );

          const columns = useColumns({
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
