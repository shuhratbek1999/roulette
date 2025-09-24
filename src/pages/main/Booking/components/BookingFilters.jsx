import React from "react";
import { Row, Col, Input, DatePicker, Select, Button } from "antd";
import { SearchOutlined, ReloadOutlined } from "@ant-design/icons";

const { RangePicker } = DatePicker;

const BookingFilters = ({ onFilter }) => {
  const [form, setForm] = React.useState({
    search: "",
    dateRange: [],
    room: null,
    status: null,
    payment: null,
  });

  const handleChange = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const handleApply = () => {
    if (onFilter) onFilter(form);
  };

  const handleReset = () => {
    const resetForm = {
      search: "",
      dateRange: [],
      room: null,
      status: null,
      payment: null,
    };
    setForm(resetForm);
    if (onFilter) onFilter(resetForm);
  };

  return (
    <div className="booking-filters">
      <Row gutter={[16, 16]}>
        <Col xs={24} sm={12} md={6}>
          <Input
            placeholder="Поиск по компании или клиенту"
            prefix={<SearchOutlined />}
            value={form.search}
            onChange={(e) => handleChange("search", e.target.value)}
          />
        </Col>
        <Col xs={24} sm={12} md={6}>
          <RangePicker
            style={{ width: "100%" }}
            value={form.dateRange}
            onChange={(val) => handleChange("dateRange", val)}
          />
        </Col>
        <Col xs={24} sm={12} md={4}>
          <Select
            placeholder="Зал"
            style={{ width: "100%" }}
            value={form.room}
            onChange={(val) => handleChange("room", val)}
            options={[
              { label: "Building A", value: "A" },
              { label: "Building B", value: "B" },
            ]}
          />
        </Col>
        <Col xs={24} sm={12} md={4}>
          <Select
            placeholder="Статус"
            style={{ width: "100%" }}
            value={form.status}
            onChange={(val) => handleChange("status", val)}
            options={[
              { label: "New", value: "new" },
              { label: "Active", value: "active" },
              { label: "Archive", value: "arxiv" },
            ]}
          />
        </Col>
        <Col xs={24} sm={12} md={4}>
          <Select
            placeholder="Оплата"
            style={{ width: "100%" }}
            value={form.payment}
            onChange={(val) => handleChange("payment", val)}
            options={[
              { label: "Оплачено", value: "paid" },
              { label: "Частично", value: "partial" },
              { label: "Долг", value: "debt" },
            ]}
          />
        </Col>
      </Row>

      <div className="filters-actions" style={{ marginTop: 16 }}>
        <Button type="primary" onClick={handleApply}>
          Применить
        </Button>
        <Button
          style={{ marginLeft: 8 }}
          icon={<ReloadOutlined />}
          onClick={handleReset}
        >
          Сбросить
        </Button>
      </div>
    </div>
  );
};

export default BookingFilters;
