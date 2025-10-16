import React, { useEffect, useState } from "react";
import { Routes, Route, useNavigate } from "react-router-dom";
import { Card, Button, message } from "antd";
import { PlusOutlined, DeleteOutlined, SendOutlined } from "@ant-design/icons";

import StatsCards from "./components/StatsCards";
import BookingFilters from "./components/BookingFilters";
import BookingsTable from "./components/BookingsTable";
import BookingFormPage from "./BookingFormPage";
import PaymentModal from "./components/PaymentModal";

import "./index.style.scss";
import axios from "axios";
const API_URL = import.meta.env.VITE_API_URL;

const Booking = () => {
  const navigate = useNavigate();
  const [rows, setRows] = useState([
    {
      id: 1,
      company: "IT Academy",
      client: "Aliyev Aziz",
      phone: "+998 90 123 45 67",
      room: "Building A / Room 101",
      date: "2025-09-05",
      total: 2000000,
      prepay: 1000000,
      balance: 1000000,
      paymentHistory: [
        {
          id: 1,
          date: "2025-09-01",
          amount: 500000,
          status: "paid",
          method: "Payme",
        },
        {
          id: 2,
          date: "2025-09-03",
          amount: 500000,
          status: "paid",
          method: "Click",
        },
        {
          id: 3,
          date: "2025-09-05",
          amount: 200000,
          status: "unpaid",
          method: "Naqd",
        },
        {
          id: 4,
          date: "2025-09-07",
          amount: 300000,
          status: "paid",
          method: "Karta",
        },
      ],
    },
    {
      id: 2,
      company: "W2W",
      client: "Aliyev Bounty",
      phone: "+998 90 123 45 67",
      room: "Building A / Room 101",
      date: "2025-09-05",
      total: 2000000,
      prepay: 1000000,
      balance: 1000000,
      paymentHistory: [
        {
          id: 1,
          date: "2025-09-01",
          amount: 500000,
          status: "paid",
          method: "Payme",
        },
        {
          id: 2,
          date: "2025-09-05",
          amount: 200000,
          status: "unpaid",
          method: "Naqd",
        },
        {
          id: 3,
          date: "2025-09-07",
          amount: 300000,
          status: "paid",
          method: "Karta",
        },
      ],
    },
  ]);

  const [selectedRowKeys, setSelectedRowKeys] = useState([]);
  const [editing, setEditing] = useState(null);
  const [filters, setFilters] = useState({});
  const [rooms, setRooms] = useState([]);
  const [refetchKey, setRefetchKey] = useState(0);

  useEffect(() => {
    const fetchRooms = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await axios.get(`${API_URL}/rooms`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setRooms(res.data?.result || []);
      } catch (err) {
        console.error("Rooms API Error:", err);
        message.error("Xonalarni yuklashda xatolik!");
      }
    };
    fetchRooms();
  }, []);

  const handleFilterChange = (newFilters) => {
    setFilters(newFilters);
    setRefetchKey((k) => k + 1);
  };

  const [paymentModal, setPaymentModal] = useState(false);
  const [currentBooking, setCurrentBooking] = useState(null);
  const [form] = PaymentModal.useForm?.() || [];

  const handleAdd = () => {
    setEditing(null);
    navigate("/main/booking/form");
  };


  const handleEdit = (record) => {
    setEditing(record);
    navigate(`/main/booking/edit/${record.id}`);
  };

  const handleDelete = (id) => {
    setRows((prev) => prev.filter((r) => r.id !== id));
    message.success("Booking deleted");
  };

  const handleSave = (values, editingRecord) => {
    if (editingRecord) {
      setRows((prev) =>
        prev.map((r) =>
          r.id === editingRecord.id ? { ...editingRecord, ...values } : r
        )
      );
      message.success("Booking updated");
    } else {
      const newItem = { id: Date.now(), ...values };
      setRows((prev) => [...prev, newItem]);
      message.success("Add new booking!");
    }
    setEditing(null);
    navigate("/main/booking");
  };

  const handleBulkDelete = () => {
    setRows((prev) => prev.filter((r) => !selectedRowKeys.includes(r.id)));
    setSelectedRowKeys([]);
    message.success("Selected booking deleted!");
  };

  const handleSendTelegram = () => {
    message.info("Sent to Telegram (mock)");
  };

  // Payment Modal ochish
  const openPaymentModal = (record) => {
    setCurrentBooking(record);
    setPaymentModal(true);
    form?.resetFields();
  };

  // Payment Modal saqlash
  const handlePaymentSubmit = () => {
    form.validateFields().then((values) => {
      setRows((prev) =>
        prev.map((r) =>
          r.id === currentBooking.id
            ? {
                ...r,
                prepay: r.prepay + values.amount,
                balance: r.total - (r.prepay + values.amount),
                paymentMethod: values.method,
                lastPaymentDate: values.date.format("YYYY-MM-DD"),
                paymentHistory: [
                  ...(r.paymentHistory || []),
                  {
                    id: Date.now(),
                    date: values.date.format("YYYY-MM-DD"),
                    amount: values.amount,
                    status: "paid",
                    method: values.method,
                  },
                ],
              }
            : r
        )
      );
      setPaymentModal(false);
      message.success("Add payment!");
    });
  };

  return (
    <>
      <Routes>
        <Route
          index
          element={
            <div className="bookings-page">
              <Card style={{ marginBottom: 20 }}>
                <StatsCards rows={rows} />
              </Card>

              <Card style={{ marginBottom: 20 }}>
                <BookingFilters onFilter={handleFilterChange} rooms={rooms} />
              </Card>

              <Card>
                <div className="bookings-actions">
                  <Button
                    type="primary"
                    icon={<PlusOutlined />}
                    onClick={handleAdd}
                  >
                    New booking
                  </Button>
                  <Button
                    danger
                    disabled={!selectedRowKeys.length}
                    icon={<DeleteOutlined />}
                    onClick={handleBulkDelete}
                  >
                    Delete selected
                  </Button>
                  <Button
                    disabled={!selectedRowKeys.length}
                    icon={<SendOutlined />}
                    onClick={handleSendTelegram}
                  >
                    Send to Telegram
                  </Button>
                </div>

                <BookingsTable
                  selectedRowKeys={selectedRowKeys}
                  setSelectedRowKeys={setSelectedRowKeys}
                  onEdit={handleEdit}
                  onDelete={handleDelete}
                  onPayment={openPaymentModal}
                  filters={filters}
                  refetchKey={refetchKey}
                />
              </Card>
            </div>
          }
        />

        <Route path="form" element={<BookingFormPage onSave={handleSave} />} />
        <Route
          path="edit/:id"
          element={<BookingFormPage onSave={handleSave} editing={editing} />}
        />
      </Routes>

      {/* 🔹 Payment Modal */}
      <PaymentModal
        open={paymentModal}
        onCancel={() => setPaymentModal(false)}
        onSubmit={handlePaymentSubmit}
        booking={currentBooking}
        form={form}
      />
    </>
  );
};

export default Booking;
