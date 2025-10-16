import React, { useState, useEffect } from "react";
import {
  Table,
  Input,
  Select,
  message,
  Card,
  Typography,
  Row,
  Col,
} from "antd";
import { SearchOutlined } from "@ant-design/icons";
import useColumns from "./columns";
import { usePost } from "../../../hooks";
import Get from "../../../hooks/modules/getModule";
import { useNavigate } from "react-router-dom";

const { Title } = Typography;

const Clients = () => {
  const [searchText, setSearchText] = useState("");
  const { mutate: isPending } = usePost();
  const [rows, setRows] = useState([]);
  const navigate = useNavigate();
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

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
            Clients
          </Title>
        </Col>
        <Col>
          <Input
            placeholder="Qidirish..."
            prefix={<SearchOutlined />}
            allowClear
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            style={{ width: 220, borderRadius: 8 }}
          />
        </Col>
      </Row>

      {/*  GET /clients */}
      <Get name="clients/get" url="/clients/get" dataKey="result">
        {({ items, isDataLoading, refetch }) => {
          useEffect(() => {
            setRows(items);
          }, [items]);

          // Filtering
          const filteredData = rows.filter((u) => {
            const byName = u.name
              ?.toLowerCase()
              .includes(searchText.toLowerCase());
            return byName;
          });

          const columns = useColumns({
            refetch,
            currentPage,
            pageSize,
          });

          return (
            <Table
              rowKey="id"
              dataSource={filteredData}
              columns={columns}
              pagination={{
                current: currentPage,
                pageSize,
                total: filteredData.length,
                onChange: (page, size) => {
                  setCurrentPage(page);
                  setPageSize(size);
                },
              }}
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

export default Clients;
