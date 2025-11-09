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
    title: "Balance",
    key: "balance",
    width: 150,
    render: (_, record) => {
      const balance = record.Wallet?.balance ?? 0;
      const isNegative = balance < 0;

      return (
        <div
          style={{
            padding: "4px 8px",
            borderRadius: 6,
            background: isNegative ? "#ffe5e5" : "#e9ffe7",
            color: isNegative ? "#d00000" : "#058b00",
            fontWeight: 600,
            width: "fit-content",
          }}
        >
          {balance.toLocaleString()} so'm
        </div>
      );
    },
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
