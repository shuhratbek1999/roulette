import React from "react";
import { Row, Col, Input, Dropdown, Button, Checkbox } from "antd";
import { SearchOutlined, DownOutlined } from "@ant-design/icons";

const TableToolbar = ({
  searchText,
  setSearchText,
  allColumns,
  visibleColumns,
  setVisibleColumns,
}) => {
  const menuItems = (
    <div
      style={{
        padding: 8,
        maxHeight: 300,
        overflowY: "auto",
        backgroundColor: "#fff",
        borderRadius: 8,
        boxShadow: "0 2px 8px rgba(0, 0, 0, 0.15)",
      }}
    >
      {allColumns.map((col) => (
        <div key={col.key} style={{ marginBottom: 4 }}>
          <Checkbox
            checked={visibleColumns.includes(col.key)}
            onChange={(e) => {
              if (e.target.checked) {
                setVisibleColumns([...visibleColumns, col.key]);
              } else {
                setVisibleColumns(
                  visibleColumns.filter((k) => k !== col.key)
                );
              }
            }}
          >
            {col.title}
          </Checkbox>
        </div>
      ))}
    </div>
  );

  return (
    <Row style={{ marginBottom: 16 }} gutter={16} align="middle">
      <Col flex="auto">
        <Input
          placeholder="Qidiruv..."
          prefix={<SearchOutlined />}
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
        />
      </Col>
      <Col>
        <Dropdown overlay={menuItems} trigger={["click"]} placement="bottomRight">
          <Button>
            Columns <DownOutlined />
          </Button>
        </Dropdown>
      </Col>
    </Row>
  );
};

export default TableToolbar;
