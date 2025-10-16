import React from "react";
import { Table, Typography, Button, Space, Tag } from "antd";
import { PlusOutlined } from "@ant-design/icons";

const { Title } = Typography;

const PaymentHistory = () => {
  const dataSource = [
    { key: "1", date: "2025-09-01", amount: 500000, method: "online" },
    { key: "2", date: "2025-09-03", amount: 500000, method: "transfer" },
    { key: "3", date: "2025-09-05", amount: 200000, method: "cash" },
    { key: "4", date: "2025-09-07", amount: 300000, method: "transfer" },
  ];

  const columns = [
    {
      title: "#",
      dataIndex: "key",
      key: "key",
      width: 60,
      align: "center",
      render: (_, __, index) => index + 1,
    },
    {
      title: "Date",
      dataIndex: "date",
      key: "date",
      align: "center",
      render: (text) => <Tag color="blue">{text}</Tag>,
    },
    {
      title: "Amount",
      dataIndex: "amount",
      key: "amount",
      align: "right",
      render: (text) => (
        <strong>
          {text.toLocaleString("uz-UZ")} <span style={{ color: "#999" }}>so‘m</span>
        </strong>
      ),
    },
    {
      title: "Method",
      dataIndex: "method",
      key: "method",
      align: "center",
      render: (method) => {
        const colors = {
          online: "green",
          cash: "green",
          transfer: "green",
        };
        return <Tag color={colors[method] || "default"}>{method}</Tag>;
      },
    },
  ];

  return (
    <div
      style={{
        background: "#fff",
        borderRadius: 12,
        padding: 24,
        maxWidth: 700
      }}
    >
      <Title level={5} style={{ marginBottom: 16 }}>
        Payment history of the booking
      </Title>

      <Table
        dataSource={dataSource}
        columns={columns}
        pagination={false}
        bordered
        size="small"
        style={{ marginBottom: 16 }}
      />

      <Button type="dashed" icon={<PlusOutlined />}>
        Add Payment
      </Button>
    </div>
  );
};

export default PaymentHistory;