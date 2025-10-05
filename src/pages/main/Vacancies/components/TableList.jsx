import React, { useMemo, useState } from "react";
import { Table } from "antd";
import TableToolbar from "./TableToolbar";
import getTableColumns from "./columns";

const TableList = ({ vacancies, onEdit, onDelete }) => {
  const allColumns = getTableColumns({ onEdit, onDelete });

  const [searchText, setSearchText] = useState("");
  const [visibleColumns, setVisibleColumns] = useState(
    allColumns.map((c) => c.key)
  );

  const filteredColumns = allColumns.filter((col) =>
    visibleColumns.includes(col.key)
  );

  const filteredData = useMemo(() => {
    if (!searchText) return vacancies;
    return vacancies.filter((vac) =>
      Object.values(vac.title || {}).some((val) =>
        val?.toLowerCase().includes(searchText.toLowerCase())
      )
    );
  }, [searchText, vacancies]);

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
        scroll={{ x: "1250px" }} 
        bordered
      />
    </>
  );
};

export default TableList;
