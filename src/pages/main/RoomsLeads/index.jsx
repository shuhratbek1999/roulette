import React, { useState } from "react";
import {
  Table,
  Tag,
  Button,
  Popconfirm,
  Space,
  Input,
  Select,
  message,
  Card,
  Typography,
  Row,
  Col,
} from "antd";
import { DeleteOutlined, SearchOutlined } from "@ant-design/icons";

const { Title } = Typography;
const { Option } = Select;

// Demo uchun boshlang'ich ma'lumotlar
const initialData = [
  {
    id: 1,
    name: "Ali Valiyev",
    phone: "+998 90 123 45 67",
    company: "IT Company",
    date: "2025-10-10",
    startTime: "10:00",
    endTime: "12:00",
    roomType: "Konferensiya zali",
    participants: 15,
    duration: 2,
    comment: "Mikrofon kerak bo‘ladi",
    status: "new",
  },
  {
    id: 2,
    name: "Dilnoza Karimova",
    phone: "+998 91 222 33 44",
    company: "Marketing Pro",
    date: "2025-10-12",
    startTime: "14:00",
    endTime: "16:00",
    roomType: "Seminar zali",
    participants: 25,
    duration: 2,
    comment: "Projektor kerak",
    status: "approved",
  },
];

const statusOptions = [
  { value: "new", label: "Yangi", color: "blue" },
  { value: "pending", label: "Kutilmoqda", color: "orange" },
  { value: "approved", label: "Tasdiqlandi", color: "green" },
  { value: "rejected", label: "Rad etildi", color: "red" },
];

const RoomsLeads = () => {
  const [rows, setRows] = useState(initialData);
  const [searchText, setSearchText] = useState("");
  const [statusFilter, setStatusFilter] = useState(null);

  const handleDelete = (id) => {
    setRows((prev) => prev.filter((r) => r.id !== id));
    message.success("Booking deleted!");
  };

  const handleStatusChange = (id, newStatus) => {
    setRows((prev) =>
      prev.map((r) => (r.id === id ? { ...r, status: newStatus } : r))
    );
    message.success("Status updated!");
  };

  const filteredData = rows.filter((r) => {
    const matchesSearch =
      r.name.toLowerCase().includes(searchText.toLowerCase()) ||
      r.company.toLowerCase().includes(searchText.toLowerCase()) ||
      r.phone.toLowerCase().includes(searchText.toLowerCase());
    const matchesStatus = statusFilter ? r.status === statusFilter : true;
    return matchesSearch && matchesStatus;
  });

  const columns = [
    {
      title: "№",
      key: "index",
      render: (_, __, index) => index + 1,
      width: 60,
    },
    {
      title: "Name",
      dataIndex: "name",
      key: "name",
    },
    {
      title: "Phone",
      dataIndex: "phone",
      key: "phone",
      width: 150,
    },
    {
      title: "Company",
      dataIndex: "company",
      key: "company",
    },
    {
      title: "Date",
      dataIndex: "date",
      key: "date",
    },
    {
      title: "Time",
      key: "time",
      render: (_, record) => (
        <span>
          {record.startTime} - {record.endTime}
        </span>
      ),
    },
    {
      title: "Room type",
      dataIndex: "roomType",
      key: "roomType",
    },
    {
      title: "People",
      dataIndex: "participants",
      key: "participants",
      align: "center",
      width: 100,
    },
    {
      title: "Duration",
      dataIndex: "duration",
      key: "duration",
      align: "center",
      render: (v) => `${v} soat`,
    },
    {
      title: "Comment",
      dataIndex: "comment",
      key: "comment",
      ellipsis: true,
    },
    {
      title: "Status",
      dataIndex: "status",
      key: "status",
      render: (value, record) => {
        const current = statusOptions.find((s) => s.value === value);
        return (
          <Select
            value={value}
            bordered={false} 
            suffixIcon={null} 
            style={{
              width: "100%",
              boxShadow: "none",
              background: "transparent",
            }}
            dropdownStyle={{ borderRadius: 8 }}
            onChange={(newStatus) => handleStatusChange(record.id, newStatus)}
          >
            {statusOptions.map((s) => (
              <Option key={s.value} value={s.value}>
                <Tag
                  color={s.color}
                  style={{
                    fontSize: 13,
                    padding: "2px 6px",
                    borderRadius: 6,
                  }}
                >
                  {s.label}
                </Tag>
              </Option>
            ))}
          </Select>
        );
      },
    },
    {
      title: "Actions",
      key: "actions",
      render: (_, record) => (
        <Space>
          <Popconfirm
            title="Haqiqatan ham o‘chirmoqchimisiz?"
            okText="Ha"
            cancelText="Yo‘q"
            onConfirm={() => handleDelete(record.id)}
          >
            <Button danger icon={<DeleteOutlined />} size="small"></Button>
          </Popconfirm>
        </Space>
      ),
    },
  ];

  return (
    <Card
      style={{
        borderRadius: "12px",
        boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
        padding: "10px",
      }}
    >
      <Row
        justify="space-between"
        align="middle"
        style={{ marginBottom: "30px" }}
      >
        <Col>
          <Title level={3} style={{ margin: 0 }}>
            Rooms Leads
          </Title>
        </Col>
        <Col>
          <Space>
            <Input
              placeholder="Search..."
              prefix={<SearchOutlined />}
              allowClear
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              style={{ width: 220, borderRadius: 8 }}
            />
            <Select
              placeholder="Status bo‘yicha filter"
              allowClear
              style={{ width: 220 }}
              value={statusFilter}
              onChange={(val) => setStatusFilter(val)}
              dropdownStyle={{ borderRadius: 8 }}
            >
              {statusOptions.map((s) => (
                <Option key={s.value} value={s.value}>
                  <Tag
                    color={s.color}
                    style={{ fontSize: 13, padding: "2px 6px" }}
                  >
                    {s.label}
                  </Tag>
                </Option>
              ))}
            </Select>
          </Space>
        </Col>
      </Row>

      <Table
        rowKey="id"
        dataSource={filteredData}
        columns={columns}
        pagination={{ pageSize: 5 }}
        scroll={{ x: "1450px" }}
        bordered
        size="middle"
        style={{ borderRadius: 12 }}
      />
    </Card>
  );
};

export default RoomsLeads;
