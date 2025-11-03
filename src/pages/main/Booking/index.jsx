import React, { useEffect, useState } from "react";
import { Routes, Route, useNavigate } from "react-router-dom";
import { Card, Button, message, Form } from "antd";
import { PlusOutlined, DeleteOutlined, SendOutlined } from "@ant-design/icons";
import axios from "axios";
import BookingFilters from "./components/BookingFilters";
import BookingsTable from "./components/BookingsTable";
import BookingFormPage from "./BookingFormPage";
import PaymentModal from "./components/PaymentModal";

import "./index.style.scss";
import { api } from "../../../services";

const API_URL = import.meta.env.VITE_API_URL;

const Booking = () => {
  const navigate = useNavigate();
  const [rows, setRows] = useState([]);
  const [selectedRowKeys, setSelectedRowKeys] = useState([]);
  const [editing, setEditing] = useState(null);
  const [filters, setFilters] = useState({});
  const [rooms, setRooms] = useState([]);
  const [refetchKey, setRefetchKey] = useState(0);
  const [paymentModal, setPaymentModal] = useState(false);
  const [currentBooking, setCurrentBooking] = useState(null);
  const [form] = Form.useForm();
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
    refetch();
  };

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
      await api.delete(`/reservations/delete/${JSON.stringify(payload)}`);
      message.success("Rezervatsiyalar o‘chirildi!");
      refetch();
    } catch (err) {
      console.error(err);
      message.error("O‘chirishda xatolik!");
    }
  };

  const handleBulkDelete = async () => {
    if (!selectedRowKeys.length) return;
    await handleDelete(selectedRowKeys);
    setSelectedRowKeys([]);
  };

  const handleSendTelegram = async () => {
    if (!selectedRowKeys.length) {
      return message.warning("Hech bo‘lmasa bitta rezervatsiyani tanlang!");
    }
    try {
      const token = localStorage.getItem("token");

      const payload = {
        booking_ids: selectedRowKeys,
      };
      await axios.post(`${API_URL}/reservations/send-to-tg`, payload, {
        headers: { Authorization: `Bearer ${token}` },
      });
      message.success("Tanlangan bookinglar Telegram’ga yuborildi!");
    } catch (error) {
      console.error("Telegram yuborishda xatolik:", error);
      message.error(
        error.response?.data?.message ||
          "Telegram’ga yuborishda xatolik yuz berdi!"
      );
    }
  };

  const handleSendTomorrow = async () => {
  try {
    const token = localStorage.getItem("token");

    await axios.post(`${API_URL}/reservations/send-to-tg-features`, {}, {
      headers: {
        Authorization: `Bearer ${token}`,
      }
    });

    message.success("Ertangi eventlar Telegram guruhlarga yuborildi!");
  } catch (error) {
    message.error(
      error.response?.data?.message ||
        "Yuborishda xatolik yuz berdi!"
    );
  }
};


  const openPaymentModal = (record) => {
    setCurrentBooking(record);
    form.resetFields();
    setPaymentModal(true);
  };

  const handlePaymentSubmit = async () => {
    try {
      const values = await form.validateFields();

      const payload = {
        amount: values.amount,
        transaction_method: values.method,
      };

      const token = localStorage.getItem("token");
      await axios.post(
        `${API_URL}/reservations/payment/${currentBooking?.id}`,
        payload,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      message.success("To‘lov muvaffaqiyatli yuborildi!");
      setPaymentModal(false);
      form.resetFields();
      refetch();
    } catch (error) {
      console.error("Payment error:", error);
      message.error(
        error.response?.data?.message || "To‘lov yuborishda xatolik yuz berdi!"
      );
    }
  };

  return (
    <>
      <Routes>
        <Route
          index
          element={
            <div className="bookings-page">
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

                  <Button icon={<SendOutlined />} onClick={handleSendTomorrow}>
                    Send to Tomorrow
                  </Button>
                </div>

                <BookingsTable
                  selectedRowKeys={selectedRowKeys}
                  setSelectedRowKeys={setSelectedRowKeys}
                  onEdit={handleEdit}
                  onDelete={refetch}
                  onPayment={openPaymentModal}
                  filters={filters}
                  paymentModal={paymentModal}
                  setPaymentModal={setPaymentModal}
                  currentBooking={currentBooking}
                  // refetch={refetch}
                  refetchKey={refetchKey}
                />
              </Card>
            </div>
          }
        />

        <Route path="form" element={<BookingFormPage onSave={refetch} />} />
        <Route
          path="edit/:id"
          element={<BookingFormPage onSave={refetch} editing={editing} />}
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
