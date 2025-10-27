import React from "react";
import Delete from "../../../components/Delete";

const useColumns = ({ refetch, currentPage, pageSize }) => [
  {
    title: "№",
    key: "index",
    render: (_, __, index) => index + 1 + (currentPage - 1) * pageSize,
    width: 60,
  },
  {
    title: "Ism",
    dataIndex: "name",
    key: "name",
    width: 200,
  },
  {
    title: "Company name",
    dataIndex: "company_name",
    key: "company_name",
    width: 200,
  },
  {
      title: "Actions",
      key: "actions",
      width: 100,
      fixed: "right",
      render: (_, record) => (
        <Delete id={record.id} url="/clients" refetch={refetch} />
      ),
    },
];

export default useColumns;
