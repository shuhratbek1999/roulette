import React, { useState, useEffect } from "react";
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

const VacanciesLeads = () => {
  const [searchText, setSearchText] = useState("");
  const [statusFilter, setStatusFilter] = useState(null);
  const { mutate: sendRequest, isPending } = usePost();
  const [rows, setRows] = useState([]);
  const navigate = useNavigate();

  // Status change
  const handleStatusChange = (id, newStatus, refetch) => {
    sendRequest(
      {
        url: `/vacancy-leads/${id}`,
        method: "patch",
        data: { status: newStatus },
      },
      {
        onSuccess: () => {
          message.success("Status muvaffaqiyatli yangilandi");
          refetch();
        },
        onError: () => {
          message.error("Statusni yangilashda xatolik");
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
            Vacancy leads
          </Title>
        </Col>
        <Col>
          <Space>
            <Input
              placeholder="Qidirish..."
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

      {/*  GET /vacancy-leads */}
      <Get name="vacancy-leads" url="/vacancy-leads" dataKey="result">
        {({ items, isDataLoading, refetch }) => {
          useEffect(() => {
            setRows(items);
          }, [items]);

          // Filter
          const filteredData = rows.filter((u) => {
            const byName = u.name
              ?.toLowerCase()
              .includes(searchText.toLowerCase());
            const byStatus = statusFilter ? u.status === statusFilter : true;
            return byName && byStatus;
          });

          const columns = useColumns({
            handleStatusChange: (id, status) => handleStatusChange(id, status, refetch),
            refetch,
          });

          return (
            <Table
              rowKey="id"
              dataSource={filteredData}
              columns={columns}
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

export default VacanciesLeads;
