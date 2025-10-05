import React, { useState, useMemo } from "react";
import { Table } from "antd";
import getTableColumns from "./columns";
import TableToolbar from "./TableToolbar";

const CardList = ({ halls, onEdit, onDelete }) => {
  const allColumns = getTableColumns(onEdit, onDelete);

  const [searchText, setSearchText] = useState("");
  const [visibleColumns, setVisibleColumns] = useState(
    allColumns.map((c) => c.key)
  );

  const filteredColumns = allColumns.filter((col) =>
    visibleColumns.includes(col.key)
  );

  const filteredData = useMemo(() => {
    if (!searchText) return halls;
    return halls.filter((hall) =>
      Object.values(hall.title || {}).some((val) =>
        val?.toLowerCase().includes(searchText.toLowerCase())
      )
    );
  }, [searchText, halls]);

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
        dataSource={filteredData}
        columns={filteredColumns}
        pagination={{ pageSize: 5 }}
        bordered
      />
    </>
  );
};

export default CardList;
