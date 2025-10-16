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
import { api } from "../../../services/api"; 
const API_URL = import.meta.env.VITE_API_URL;

const Booking = () => {
  const navigate = useNavigate();
  const [rows, setRows] = useState([]);
  const [selectedRowKeys, setSelectedRowKeys] = useState([]);
  const [editing, setEditing] = useState(null);
  const [filters, setFilters] = useState({});
  const [rooms, setRooms] = useState([]);
  const [refetchKey, setRefetchKey] = useState(0);
  const refetch = () => setRefetchKey((k) => k + 1);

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

  const handleDelete = async (ids) => {
    try {
      const payload = Array.isArray(ids) ? ids : [ids];
      await api.delete(`/reservations/delete/${JSON.stringify(ids)}`, {
        // params: { ids: payload.join(",") },
      });
      message.success("Tanlangan rezervatsiyalar o‘chirildi!");
      setRefetchKey((k) => k + 1);
    } catch (err) {
      console.error(err);
      message.error("O‘chirishda xatolik!");
    }
  };

  const handleBulkDelete = async () => {
    if (!selectedRowKeys.length) return;

    try {
      await api.delete(`/reservations/delete/${JSON.stringify(selectedRowKeys)}`, {});
      message.success("Tanlangan rezervatsiyalar o‘chirildi!");
      setRefetchKey((k) => k + 1);
      setSelectedRowKeys([]);
    } catch (err) {
      console.error(err);
      message.error("O‘chirishda xatolik!");
    }
  };

  const handleSendTelegram = () => {
    message.info("Sent to Telegram (mock)");
  };

  const openPaymentModal = (record) => {
    setCurrentBooking(record);
    setPaymentModal(true);
    form?.resetFields();
  };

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
              {/* <Card style={{ marginBottom: 20 }}>
                <StatsCards rows={rows} />
              </Card> */}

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
                  refetch={refetch}
                  refetchKey={refetchKey}
                />
              </Card>
            </div>
          }
        />

        <Route path="form" element={<BookingFormPage onSave={() => {}} />} />
        <Route
          path="edit/:id"
          element={<BookingFormPage onSave={() => {}} editing={editing} />}
        />
      </Routes>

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