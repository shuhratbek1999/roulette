import React from "react";
import { Input, Select, Space, Button } from "antd";
import { SearchOutlined } from "@ant-design/icons";

export default function FilterBar({ onSearch, onReset }) {
  const [filters, setFilters] = React.useState({
    name: "",
    building: "",
  });

  const handleSearch = () => {
    onSearch(filters);
  };

  return (
    <Space style={{ marginBottom: 16 }}>
      <Input
        placeholder="Поиск по названию"
        value={filters.name}
        onChange={(e) => setFilters({ ...filters, name: e.target.value })}
      />
      <Select
        placeholder="Выберите здание"
        style={{ width: 200 }}
        value={filters.building}
        onChange={(val) => setFilters({ ...filters, building: val })}
        allowClear
      >
        <Select.Option value="Building A">Building A</Select.Option>
        <Select.Option value="Building B">Building B</Select.Option>
      </Select>
      <Button type="primary" onClick={handleSearch}>
        <SearchOutlined /> Поиск
      </Button>
      <Button onClick={onReset}>Сбросить</Button>
    </Space>
  );
}
