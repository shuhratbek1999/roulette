import React, { useMemo, useState } from "react";
import { Table } from "antd";
import TableToolbar from "./TableToolbar";
import getTableColumns from "./columns";
import Get from "../../../../hooks/modules/getModule";
import { useNavigate } from "react-router-dom";
import { usePost } from "../../../../hooks";

const TableList = ({ blogs, onEdit, onDelete, refetch }) => {
  const [search, setSearch] = useState("");
  const { mutate: sendRequest, isPending } = usePost();
  const navigate = useNavigate();
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(5);

  const allColumns = getTableColumns({
    onEdit,
    onDelete,
    refetch,
    currentPage,
    pageSize,
  });

  const [searchText, setSearchText] = useState("");
  const [visibleColumns, setVisibleColumns] = useState(
    allColumns.map((c) => c.key)
  );

  const filteredColumns = allColumns.filter((col) =>
    visibleColumns.includes(col.key)
  );

  return (
    <>
      <TableToolbar
        searchText={searchText}
        setSearchText={setSearchText}
        allColumns={allColumns}
        visibleColumns={visibleColumns}
        setVisibleColumns={setVisibleColumns}
      />

      <Get name="blogs" url="/blogs" dataKey="result">
        {({ items = [], isDataLoading, isDataEmpty, refetch }) => {
          const filteredData = useMemo(() => {
            if (!searchText) return items;
            return items.filter(
              (item) =>
                item.name_uz
                  ?.toLowerCase()
                  .includes(searchText.toLowerCase()) ||
                item.name_ru
                  ?.toLowerCase()
                  .includes(searchText.toLowerCase()) ||
                item.name_en?.toLowerCase().includes(searchText.toLowerCase())
            );
          }, [searchText, items]);

          if (isDataLoading) return <p>Loading...</p>;
          if (isDataEmpty) return <p>No blogs found.</p>;

          return (
            <Table
              rowKey="id"
              dataSource={filteredData}
              columns={filteredColumns}
              bordered
              scroll={{ x: "1200px" }}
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
