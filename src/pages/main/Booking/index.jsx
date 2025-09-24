import React, { useState } from "react";
import { Card, Button, message } from "antd";
import {
  PlusOutlined,
  DeleteOutlined,
  SendOutlined,
  DownloadOutlined,
} from "@ant-design/icons";

import StatsCards from "./components/StatsCards";
import BookingFilters from "./components/BookingFilters";
import BookingsTable from "./components/BookingsTable";
import BookingForm from "./components/BookingForm";

import "./index.style.scss";

const Booking = () => {
  // Mock state
  const [rows, setRows] = useState([
    {
      id: 1,
      company: "IT Academy",
      client: "Aliyev Aziz",
      phone: "+998 90 123 45 67",
      room: "Building A / Room 101",
      date: "2025-09-05",
      weekday: "Пятница",
      start: "2025-09-05 09:00",
      end: "2025-09-05 12:00",
      duration: 3,
      participants: 50,
      total: 2000000,
      prepay: 1000000,
      balance: 1000000,
      paymentMethod: "Наличные",
      status: "new",
      comment: "Проектор + кофе-брейк",
    },
    {
      id: 2,
      company: "Marketing Pro",
      client: "Saidova Malika",
      phone: "+998 91 555 77 88",
      room: "Building B / Room 203",
      date: "2025-09-06",
      weekday: "Суббота",
      start: "2025-09-06 10:00",
      end: "2025-09-06 15:00",
      duration: 5,
      participants: 30,
      total: 1200000,
      prepay: 1200000,
      balance: 0,
      paymentMethod: "Click",
      status: "active",
      comment: "",
    },
  ]);

  const [selectedRowKeys, setSelectedRowKeys] = useState([]);
  const [openModal, setOpenModal] = useState(false);
  const [editing, setEditing] = useState(null);

  // --- Handlers ---
  const handleAdd = () => {
    setEditing(null);
    setOpenModal(true);
  };

  const handleEdit = (record) => {
    setEditing(record);
    setOpenModal(true);
  };

  const handleDelete = (id) => {
    setRows((prev) => prev.filter((r) => r.id !== id));
    message.success("Бронирование удалено");
  };

  const handleSave = (values) => {
    if (editing) {
      setRows((prev) =>
        prev.map((r) => (r.id === editing.id ? { ...editing, ...values } : r))
      );
      message.success("Бронирование обновлено");
    } else {
      const newItem = { id: Date.now(), ...values };
      setRows((prev) => [...prev, newItem]);
      message.success("Новое бронирование добавлено");
    }
    setOpenModal(false);
  };

  const handleBulkDelete = () => {
    setRows((prev) => prev.filter((r) => !selectedRowKeys.includes(r.id)));
    setSelectedRowKeys([]);
    message.success("Выбранные бронирования удалены");
  };

  const handleSendTelegram = () => {
    message.info("Отправлено в Telegram (mock)");
  };

  const handleExport = () => {
    message.info("Экспортировано в CSV (mock)");
  };

  return (
    <div className="bookings-page">
      <Card style={{ marginBottom: 20 }}>
        <StatsCards rows={rows} />
      </Card>

      {/* Filters */}
      <Card style={{ marginBottom: 20 }}>
        <BookingFilters />
      </Card>

      <Card>
        {/* Actions */}
        <div className="bookings-actions">
          <Button
            type="primary"
            icon={<PlusOutlined />}
            onClick={handleAdd}
          >
            Новое бронирование
          </Button>
          <Button
            danger
            disabled={!selectedRowKeys.length}
            icon={<DeleteOutlined />}
            onClick={handleBulkDelete}
          >
            Удалить выбранные
          </Button>
          <Button
            disabled={!selectedRowKeys.length}
            icon={<SendOutlined />}
            onClick={handleSendTelegram}
          >
            Отправить в Telegram
          </Button>
          <Button
            icon={<DownloadOutlined />}
            onClick={handleExport}
          >
            Экспорт CSV
          </Button>
        </div>

        {/* Table */}
        <BookingsTable
          rows={rows}
          selectedRowKeys={selectedRowKeys}
          setSelectedRowKeys={setSelectedRowKeys}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />
      </Card>

      {/* Modal Form */}
      {openModal && (
        <BookingForm
          open={openModal}
          onCancel={() => setOpenModal(false)}
          onSave={handleSave}
          editing={editing}
        />
      )}
    </div>
  );
};

export default Booking;
