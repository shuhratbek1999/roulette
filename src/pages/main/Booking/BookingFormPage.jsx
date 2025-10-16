import React, { useEffect, useState } from "react";
import {
  Form,
  Input,
  Select,
  DatePicker,
  TimePicker,
  InputNumber,
  Radio,
  Space,
  Row,
  Col,
  Button,
  Card,
  Typography,
  message,
} from "antd";
import { ArrowLeftOutlined, SaveOutlined } from "@ant-design/icons";
import { useNavigate } from "react-router-dom";
import dayjs from "dayjs";
import axios from "axios";
import { API_URL } from "../../../shared/env";
import { computeDurationHours, PAYMENT_METHODS } from "./components/helpers";
import usePost from "../../../hooks/usePost";

const { Title } = Typography;

const BookingFormPage = ({ onSave, editing }) => {
  const [form] = Form.useForm();
  const navigate = useNavigate();
  const { mutate } = usePost();
  const [rooms, setRooms] = useState([]);
  const [clients, setClients] = useState([]);
  const [selectedClientId, setSelectedClientId] = useState(null);

  // Get data
  useEffect(() => {
    const fetchData = async () => {
      try {
        const token = localStorage.getItem("token");

        const results = await Promise.allSettled([
          axios.get(`${API_URL}/rooms`, {
            headers: { Authorization: `Bearer ${token}` },
          }),
          axios.get(`${API_URL}/clients/get`, {
            headers: { Authorization: `Bearer ${token}` },
          }),
        ]);

        // Rooms
        if (results[0].status === "fulfilled") {
          const roomsData = results[0].value?.data?.result || [];
          const filteredRooms = roomsData.filter((r) => r && r.id && r.name);
          setRooms(filteredRooms);
        } else {
          console.warn("Rooms ma'lumotlari yuklanmadi:", results[0].reason);
          setRooms([]);
        }

        // Clients
        if (results[1].status === "fulfilled") {
          const clientsData = results[1].value?.data?.result || [];
          const filteredClients = clientsData.filter(
            (c) => c && c.id && c.name
          );
          setClients(filteredClients);
        } else {
          console.warn("Clients ma'lumotlari yuklanmadi:", results[1].reason);
          setClients([]);
        }
      } catch (err) {
        console.error("Fetch error:", err);
        message.error("Ma'lumotlarni yuklashda xatolik!");
      }
    };

    fetchData();
  }, []);

  // Eddit
  useEffect(() => {
    if (editing) {
      form.setFieldsValue({
        ...editing,
        date: dayjs(editing.start_datetime),
        timeStart: dayjs(editing.start_datetime),
        timeEnd: dayjs(editing.end_datetime),
        room_id: editing.room_id,
        client_id: editing.client_id,
      });
      setSelectedClientId(editing.client_id);
    }
  }, [editing, form]);

  const handleSubmit = async () => {
    try {
      const values = await form.validateFields();
      const durationH = computeDurationHours(values.timeStart, values.timeEnd);

      const formData = {
        start_datetime: values.timeStart.valueOf(),
        end_datetime: values.timeEnd.valueOf(),
        duration: durationH * 3600000,
        participants_count: values.participants,
        price: values.total,
        pre_payment: values.prepay,
        remainder: values.total - values.prepay,
        room_id: values.room_id,
        client_id: values.client_id || null,
        comment: values.comment || "",
        payment_method: values.paymentMethod,
        company: values.company,
        client: values.client,
        phone: values.phone,
      };

      mutate(
        {
          url: editing
            ? `/reservations/update/${editing.id}`
            : "/reservations/create",
          method: editing ? "PATCH" : "POST",
          data: formData,
        },
        {
          onSuccess: (data) => {
            message.success(editing ? "Booking updated!" : "Booking added!");
            onSave?.(data.result, !!editing);
            navigate("/main/booking");
          },
          onError: (err) => {
            console.error("Mutate error:", err);
            message.error(
              err.response?.data?.message || "Yuborishda xatolik yuz berdi!"
            );
          },
        }
      );
    } catch (err) {
      console.log("Validation error:", err);
    }
  };

  return (
    <Card
      style={{
        borderRadius: 16,
        boxShadow: "0 8px 30px rgba(0,0,0,0.05)",
        padding: 20,
      }}
    >
      <Title level={3} style={{ marginBottom: 20 }}>
        {editing ? "Edit booking" : "New booking"}
      </Title>

      <Form form={form} layout="vertical">
        <Row gutter={[16, 16]}>
          {/* Clients */}
          <Col span={8}>
            <Form.Item name="client_id" label="Client (choose from list)">
              <Select
                placeholder="Select client"
                options={clients.map((b) => ({
                  label: b.name,
                  value: b.id,
                }))}
                onChange={(value) => setSelectedClientId(value)}
                allowClear
              />
            </Form.Item>
          </Col>

          {/* Faqat yangi client bo‘lsa */}
          {!selectedClientId && (
            <>
              <Col span={8}>
                <Form.Item
                  name="company"
                  label="Company"
                  rules={[{ required: true, message: "Enter company name" }]}
                >
                  <Input placeholder="Enter company name" />
                </Form.Item>
              </Col>
              <Col span={8}>
                <Form.Item
                  name="client"
                  label="Client"
                  rules={[{ required: true, message: "Enter client name" }]}
                >
                  <Input placeholder="F.I.O" />
                </Form.Item>
              </Col>
              <Col span={8}>
                <Form.Item
                  name="phone"
                  label="Telephone"
                  rules={[{ required: true, message: "Enter phone number" }]}
                >
                  <Input placeholder="+998 90 123 45 67" />
                </Form.Item>
              </Col>
            </>
          )}

          {/* Date va vaqt */}
          {/* <Col span={8}>
            <Form.Item name="date" label="Date" rules={[{ required: true }]}>
              <DatePicker className="w-full" />
            </Form.Item>
          </Col> */}
          {/* <Col span={8}>
            <Form.Item
              name="timeStart"
              label="Start time"
              rules={[{ required: true }]}
            >
              <TimePicker className="w-full" format="HH:mm" />
            </Form.Item>
          </Col>
          <Col span={8}>
            <Form.Item
              name="timeEnd"
              label="End time"
              rules={[{ required: true }]}
            >
              <TimePicker className="w-full" format="HH:mm" />
            </Form.Item>
          </Col> */}

          <Col span={8}>
            <Form.Item
              name="timeStart"
              label="Start date & time"
              rules={[
                { required: true, message: "Select start date and time" },
              ]}
            >
              <DatePicker
                className="w-full"
                format="YYYY-MM-DD HH:mm"
                showTime={{ format: "HH:mm" }}
                placeholder="Select start date & time"
              />
            </Form.Item>
          </Col>

          <Col span={8}>
            <Form.Item
              name="timeEnd"
              label="End date & time"
              rules={[{ required: true, message: "Select end date and time" }]}
            >
              <DatePicker
                className="w-full"
                format="YYYY-MM-DD HH:mm"
                showTime={{ format: "HH:mm" }}
                placeholder="Select end date & time"
              />
            </Form.Item>
          </Col>

          {/* Xonalar */}
          <Col span={8}>
            <Form.Item name="room_id" label="Room" rules={[{ required: true }]}>
              <Select
                placeholder="Select room"
                options={rooms.map((r) => ({ label: r.name, value: r.id }))}
                showSearch
              />
            </Form.Item>
          </Col>

          {/* Qolgan inputlar */}
          <Col span={8}>
            <Form.Item
              name="participants"
              label="Number of people"
              rules={[{ required: true }]}
            >
              <InputNumber min={1} className="w-full" />
            </Form.Item>
          </Col>

          <Col span={8}>
            <Form.Item
              name="total"
              label="Total price"
              rules={[{ required: true }]}
            >
              <InputNumber min={0} step={10000} className="w-full" />
            </Form.Item>
          </Col>

          <Col span={8}>
            <Form.Item
              name="prepay"
              label="Prepayment"
              rules={[{ required: true }]}
            >
              <InputNumber min={0} step={10000} className="w-full" />
            </Form.Item>
          </Col>

          <Col span={24}>
            <Form.Item
              name="paymentMethod"
              label="Payment method"
              rules={[{ required: true }]}
            >
              <Radio.Group className="w-full">
                <Space wrap>
                  {PAYMENT_METHODS.map((m) => (
                    <Radio.Button key={m} value={m}>
                      {m}
                    </Radio.Button>
                  ))}
                </Space>
              </Radio.Group>
            </Form.Item>
          </Col>

          <Col span={24}>
            <Form.Item name="comment" label="Comment">
              <Input.TextArea rows={3} placeholder="Enter your message..." />
            </Form.Item>
          </Col>
        </Row>
      </Form>

      <Space style={{ marginTop: 24, justifyContent: "end" }}>
        <Button
          size="large"
          icon={<ArrowLeftOutlined />}
          onClick={() => navigate("/main/booking")}
        >
          Back
        </Button>

        <Button
          type="primary"
          size="large"
          icon={<SaveOutlined />}
          onClick={handleSubmit}
        >
          {editing ? "Edit Booking" : "Add Booking"}
        </Button>
      </Space>
    </Card>
  );
};

export default BookingFormPage;
