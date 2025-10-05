import React, { useMemo, useState } from "react";
import { Table } from "antd";
import TableToolbar from "./TableToolbar";
import getTableColumns from "./columns";

const TableList = ({ blogs, onEdit, onDelete }) => {
  const allColumns = getTableColumns({ onEdit, onDelete });

  const [searchText, setSearchText] = useState("");
  const [visibleColumns, setVisibleColumns] = useState(
    allColumns.map((c) => c.key)
  );

  const filteredColumns = allColumns.filter((col) =>
    visibleColumns.includes(col.key)
  );

  const filteredData = useMemo(() => {
    if (!searchText) return blogs;
    return blogs.filter((blog) =>
      Object.values(blog.title || {}).some((val) =>
        val?.toLowerCase().includes(searchText.toLowerCase())
      )
    );
  }, [searchText, blogs]);

  return (
    <>
      <TableToolbar
        searchText={searchText}
        setSearchText={setSearchText}
        allColumns={allColumns}
        visibleColumns={visibleColumns}
        setVisibleColumns={setVisibleColumns}
      />

      <Table
        rowKey="id"
        dataSource={filteredData}     // ✅ endi qidiruv ishlaydi
        columns={filteredColumns}    // ✅ endi kolonka filteri ishlaydi
        pagination={{ pageSize: 5 }}
        scroll={{ x: true }}
        bordered
      />
    </>
  );
};

export default TableList;
