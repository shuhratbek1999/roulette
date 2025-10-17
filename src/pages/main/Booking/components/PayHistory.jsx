
import React, { useEffect, useState } from "react";
import { Table, Typography, Tag, Button, Form } from "antd";
import Get from "../../../../hooks/modules/getModule";
import PaymentModal from "./PaymentModal";

const { Title } = Typography;

const PaymentHistory = ({ book, refetch }) => {

  useEffect(() => {
    console.log(refetch);
  }, []);

  const columns = [
    {
      title: "#",
      key: "index",
      width: 60,
      align: "center",
      render: (_, __, index) => index + 1,
    },
    {
      title: "Date",
      dataIndex: "createdAt",
      key: "createdAt",
      align: "center",
      width: 120,
      render: (text) => (
        <Tag color="blue">{new Date(text).toLocaleDateString("uz-UZ")}</Tag>
      ),
    },
    {
      title: "Amount",
      dataIndex: "amount",
      key: "amount",
      align: "center",
      render: (text) => (
        <strong>
          {text.toLocaleString("uz-UZ")}{" "}
          <span style={{ color: "#999" }}>so‘m</span>
        </strong>
      ),
    },
    {
      title: "Method",
      dataIndex: "transaction_method",
      key: "transaction_method",
      align: "center",
      render: (method) => {
        const colors = {
          online: "green",
          cash: "gold",
          transaction: "blue",
        };
        return <Tag color={colors[method] || "default"}>{method}</Tag>;
      },
    },
    {
      title: "Type",
      dataIndex: "transaction_type",
      key: "transaction_type",
      align: "center",
      render: (type) => {
        const colors = {
          payment: "green",
          withdraw: "gold",
        };
        return <Tag color={colors[type] || "default"}>{type}</Tag>;
      },
    },
  ];

  return (
    <div
      style={{
        background: "#fff",
        borderRadius: 12,
        padding: 24,
        maxWidth: 800,
      }}
    >
      <Title level={5} style={{ marginBottom: 16 }}>
        Payment History
      </Title>

      <>
        <Table
          rowKey="id"
          dataSource={book.Transactions}
          columns={columns}
          bordered
          size="small"
          pagination={{
            pageSize: 10,
          }}
        />
      </>
    </div>
  );
};

export default PaymentHistory;
