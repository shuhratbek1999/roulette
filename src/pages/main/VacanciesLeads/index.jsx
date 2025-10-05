import React, { useEffect, useState } from "react";
import {
  Table,
  Tag,
  Space,
  Button,
  Dropdown,
  Menu,
  Popconfirm,
  message,
  Input,
  Card,
} from "antd";
import { DeleteOutlined, SearchOutlined } from "@ant-design/icons";

const statusColors = {
  new: "blue",
  in_progress: "orange",
  done: "green",
};

const VacanciesLeads = () => {
  const [leads, setLeads] = useState([]);
  const [searchText, setSearchText] = useState("");

  // LocalStorage'dan leadlarni olish
  useEffect(() => {
    const storedLeads = localStorage.getItem("vacancies_leads");
    if (storedLeads && JSON.parse(storedLeads).length > 0) {
      setLeads(JSON.parse(storedLeads));
    } else {
      // demo data
      const initial = [
        {
          id: 1,
          fullname: "Ali Valiyev",
          age: 25,
          phone: "+998901112233",
          city: "Toshkent",
          comment:
            "Frontend developer bo‘lishni xohlayman Frontend developer bo‘lishni xohlayman Frontend developer bo‘lishni xohlayman Frontend developer bo‘lishni xohlayman",
          file: "cv.pdf",
          status: "new",
          date: "04.10.2025",
        },
        {
          id: 2,
          fullname: "Vali Karimov",
          age: 30,
          phone: "+998901112244",
          city: "Samarqand",
          comment: "Backend developer bo‘lishni xohlayman",
          file: "cv.pdf",
          status: "in_progress",
          date: "04.10.2025",
        },
        {
          id: 3,
          fullname: "Hasan Aliyev",
          age: 27,
          phone: "+998901112255",
          city: "Andijon",
          comment: "UI/UX designer bo‘lishni xohlayman",
          file: "cv.pdf",
          status: "done",
          date: "04.10.2025",
        },
      ];
      setLeads(initial);
      localStorage.setItem("vacancies_leads", JSON.stringify(initial));
    }
  }, []);

  // LocalStorage'ga yozish
  const saveLeads = (newLeads) => {
    setLeads(newLeads);
    localStorage.setItem("vacancies_leads", JSON.stringify(newLeads));
  };

  const handleStatusChange = (id, newStatus) => {
    const updated = leads.map((lead) =>
      lead.id === id ? { ...lead, status: newStatus } : lead
    );
    saveLeads(updated);
    message.success("Status updated!");
  };

  const handleDelete = (id) => {
    const updated = leads.filter((lead) => lead.id !== id);
    saveLeads(updated);
    message.success("Lead deleted!");
  };

  const columns = [
    {
      title: "№",
      key: "index",
      render: (_, __, index) => index + 1,
      width: 60,
    },
    {
      title: "Full name",
      dataIndex: "fullname",
      key: "fullname",
    },
    {
      title: "Age",
      dataIndex: "age",
      key: "age",
      width: 90,
      sorter: (a, b) => a.age - b.age,
    },
    {
      title: "Phone",
      dataIndex: "phone",
      key: "phone",
      width: 140,
    },
    {
      title: "City",
      dataIndex: "city",
      key: "city",
      filters: [
        { text: "Toshkent", value: "Toshkent" },
        { text: "Samarqand", value: "Samarqand" },
        { text: "Andijon", value: "Andijon" },
      ],
      onFilter: (value, record) => record.city === value,
    },
    {
      title: "Comment",
      dataIndex: "comment",
      key: "comment",
      ellipsis: true,
      width: "250px",
    },
    {
      title: "File",
      dataIndex: "file",
      key: "file",
      render: (file) =>
        file ? (
          <a href={file} target="_blank" rel="noreferrer">
            {file}
          </a>
        ) : (
          "-"
        ),
    },
    {
      title: "Status",
      dataIndex: "status",
      key: "status",
      filters: [
        { text: "New", value: "new" },
        { text: "In Progress", value: "in_progress" },
        { text: "Done", value: "done" },
      ],
      onFilter: (value, record) => record.status === value,
      render: (status, record) => {
        const menu = (
          <Menu
            onClick={({ key }) => handleStatusChange(record.id, key)}
            items={[
              { key: "new", label: "New" },
              { key: "in_progress", label: "In Progress" },
              { key: "done", label: "Done" },
            ]}
          />
        );
        return (
          <Dropdown overlay={menu} trigger={["click"]}>
            <Tag
              color={statusColors[status]}
              style={{ cursor: "pointer", padding: "5px 12px", fontSize: 14 }}
            >
              {status.replace("_", " ").toUpperCase()}
            </Tag>
          </Dropdown>
        );
      },
    },
    {
      title: "Date",
      dataIndex: "date",
      key: "date",
      width: 120,
    },
    {
      title: "Actions",
      key: "actions",
      render: (_, record) => (
        <Space>
          <Popconfirm
            title="Delete this lead?"
            onConfirm={() => handleDelete(record.id)}
          >
            <Button danger type="link">
              <DeleteOutlined />
            </Button>
          </Popconfirm>
        </Space>
      ),
    },
  ];

  // Search filter (fullname, phone, city, comment bo‘yicha)
  const filteredData = leads.filter((item) => {
    if (!searchText) return true;
    return (
      item.fullname.toLowerCase().includes(searchText.toLowerCase()) ||
      item.phone.toLowerCase().includes(searchText.toLowerCase()) ||
      item.city.toLowerCase().includes(searchText.toLowerCase()) ||
      item.comment.toLowerCase().includes(searchText.toLowerCase())
    );
  });

  return (
    <Card
      style={{
        borderRadius: "12px",
        boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
        padding: "10px 10px 0",
      }}
    >
      <Space style={{ display: "flex", justifyContent: "space-between", marginBottom: 20 }}>
        <h2>Vacancies Leads</h2>

        {/* Search */}
        <Input
          placeholder="Search by name, phone, city, comment..."
          allowClear
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
          prefix={<SearchOutlined style={{ color: "#aaa" }} />}
          style={{
            width: "400px",
            borderRadius: 8,
          }}
        />
      </Space>

      <Table
        rowKey="id"
        dataSource={filteredData}
        columns={columns}
        pagination={{ pageSize: 5 }}
        bordered
        scroll={{ x: "1270px" }}
        style={{
          borderRadius: 12,
        }}
      />
    </Card>
  );
};

export default VacanciesLeads;
