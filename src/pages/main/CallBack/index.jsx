import React, { useState } from "react";
import {
  Table,
  Tag,
  Space,
  Input,
  Select,
  message,
  Card,
  Typography,
  Row,
  Col,
} from "antd";
import { SearchOutlined } from "@ant-design/icons";
import useColumns, { statusOptions } from "./columns";
import { usePost } from "../../../hooks";
import Get from "../../../hooks/modules/getModule";
import { useNavigate } from "react-router-dom";

const { Title } = Typography;
const { Option } = Select;

const initialData = [
  {
    id: 1,
    name: "Ali Valiyev",
    phone: "+998 90 123 45 67",
    comment: "Mikrofon kerak",
    status: "new",
  },
  {
    id: 2,
    name: "Dilnoza Karimova",
    phone: "+998 91 222 33 44",
    comment: "Projektor kerak",
    status: "approved",
  },
];

const CallBack = () => {
  const [rows, setRows] = useState(initialData);
  const [searchText, setSearchText] = useState("");
  const [statusFilter, setStatusFilter] = useState(null);
  const [search, setSearch] = useState("");
  const { mutate: sendRequest, isPending } = usePost();
  const navigate = useNavigate();


  const handleStatusChange = (id, newStatus) => {
    setRows((prev) =>
      prev.map((r) => (r.id === id ? { ...r, status: newStatus } : r))
    );
    message.success("Status updated!");
  };

    const handleDelete = (id, refetch) => {
      sendRequest(
        { url: `/callbacks/${id}`, method: "delete" },
        {
          onSuccess: () => {
            message.success("Callback deleted successfully");
            refetch();
          },
  
          onError: (err) => {
            message.error(err?.response?.data?.message || "Delete failed");
          },
        }
      );
    };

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
            Call Back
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

      <Get name="callbacks" url="/callbacks" dataKey="result">
        {({ items, isDataLoading, isDataEmpty, refetch }) => {
          if (isDataLoading) return <p>Loading...</p>;
          if (isDataEmpty) return <p>No Callbacks found.</p>;

          const filteredData = !search
            ? items
            : items.filter(
                (u) =>
                  u.name_uz?.toLowerCase().includes(search.toLowerCase()) ||
                  u.name_ru?.toLowerCase().includes(search.toLowerCase()) ||
                  u.name_en?.toLowerCase().includes(search.toLowerCase())
              );

          const columns = useColumns({
            onDelete: (id) => handleDelete(id, refetch),
            refetch,
          });

          return (
            <Table
              rowKey="id"
              dataSource={filteredData}
              columns={columns({ handleStatusChange })}
              pagination={{ pageSize: 5 }}
              scroll={{ x: "900px" }}
              bordered
              loading={isDataLoading || isPending}
              style={{ borderRadius: 12 }}
            />
          );
        }}
      </Get>
    </Card>
  );
};

export default CallBack;
