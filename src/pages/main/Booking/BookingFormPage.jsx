import React, { useEffect, useState } from "react";
import {
  Form,
  Input,
  Select,
  DatePicker,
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
import { useNavigate, useParams } from "react-router-dom";
import dayjs from "dayjs";
import axios from "axios";
import { API_URL } from "../../../shared/env";
import { computeDurationHours, PAYMENT_METHODS } from "./components/helpers";
import usePost from "../../../hooks/usePost";

const { Title } = Typography;

const BookingFormPage = ({ onSave }) => {
  const [form] = Form.useForm();
  const navigate = useNavigate();
  const { mutate } = usePost();
  const { id } = useParams();
  const [rooms, setRooms] = useState([]);
  const [clients, setClients] = useState([]);
  const [selectedClientId, setSelectedClientId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const token = localStorage.getItem("token");
        const [roomsRes, clientsRes] = await Promise.all([
          axios.get(`${API_URL}/rooms`, {
            headers: { Authorization: `Bearer ${token}` },
          }),
          axios.get(`${API_URL}/clients/get`, {
            headers: { Authorization: `Bearer ${token}` },
          }),
        ]);
        setRooms(roomsRes.data?.result || []);
        setClients(clientsRes.data?.result || []);
      } catch (err) {
        console.error(err);
        message.error("Ma'lumotlarni yuklashda xatolik!");
      }
    };
    fetchData();
  }, []);

  useEffect(() => {
    const fetchBooking = async () => {
      if (!id) return;
      setLoading(true);
      try {
        const token = localStorage.getItem("token");
        const res = await axios.get(`${API_URL}/reservations/get`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        const data = res.data?.result;
        if (data) {
          const findedData = data.find((val) => {
            return val.id === id;
          });
          form.setFieldsValue({
            client_id: findedData.client_id,
            company: findedData.company_name,
            client: findedData.name,
            phone: findedData.phone_number,
            status: findedData.status,
            room_id: findedData.room_id,
            participants: findedData.participants_count,
            total: findedData.price,
            prepay: findedData.pre_payment,
            // paymentMethod: findedData.payment_method,
            comment: findedData.comment,
            timeStart: dayjs(findedData.start_datetime),
            timeEnd: dayjs(findedData.end_datetime),
          });
          setSelectedClientId(findedData.client_id);
        }
      } catch (err) {
        console.error(err);
        message.error("Rezervatsiya ma'lumotlarini olishda xatolik!");
      } finally {
        setLoading(false);
      }
    };
    fetchBooking();
  }, [id, form]);

  const handleSubmit = async () => {
    try {
      setSubmitting(true); 

      const values = await form.validateFields();
      const durationH = computeDurationHours(values.timeStart, values.timeEnd);
      console.log(durationH);

      const formData = {
        start_datetime: values.timeStart.valueOf(),
        end_datetime: values.timeEnd.valueOf(),
        duration: durationH,
        participants_count: values.participants,
        price: values.total,
        pre_payment: values.prepay,
        remainder: values.total - values.prepay,
        room_id: values.room_id,
        client_id: values.client_id || null,
        comment: values.comment || "",
        payment_method: values.paymentMethod,
        company_name: values.company,
        name: values.client,
        phone_number: values.phone,
        // status: data.status,
      };

      const url = id ? `/reservations/update/${id}` : "/reservations/create";
      const method = id ? "PATCH" : "POST";

      mutate(
        { url, method, data: formData },
        {
          onSuccess: (res) => {
            message.success(
              id
                ? "Booking successfully updated!"
                : "Booking successfully created!"
            );
            onSave?.(res.result, !!id);
            navigate("/main/booking");
          },
          onError: (err) => {
            message.error(
              err.response?.data?.message || "Yuborishda xatolik yuz berdi!"
            );
          },
          onSettled: () => {
            setSubmitting(false); 
          }
        }
      );
    } catch (err) {
      setSubmitting(false);
    }
  };

  return (
    <Card
      style={{
        borderRadius: 16,
        boxShadow: "0 8px 30px rgba(0,0,0,0.05)",
        padding: 20,
      }}
      loading={loading}
    >
      <Title level={3} style={{ marginBottom: 20 }}>
        {id ? "Edit Booking" : "New Booking"}
      </Title>

      <Form form={form} layout="vertical">
        <Row gutter={[16, 16]}>
          <Col span={8}>
            <Form.Item name="client_id" label="Client (choose from list)">
              <Select
                placeholder="Select client"
                options={clients.map((c) => ({
                  label: c.name,
                  value: c.id,
                }))}
                onChange={(value) => setSelectedClientId(value)}
                allowClear
                showSearch
                filterOption={(input, option) =>
                  (option?.label ?? "")
                    .toLowerCase()
                    .includes(input.toLowerCase())
                }
                optionFilterProp="label"
              />
            </Form.Item>
          </Col>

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

          {/* Sana va vaqt */}
          <Col span={8}>
            <Form.Item
              name="timeStart"
              label="Start date & time"
              rules={[{ required: true, message: "Select start time" }]}
            >
              <DatePicker
                className="w-full"
                format="YYYY-MM-DD HH:mm"
                showTime={{ format: "HH:mm" }}
                // disabledDate={(current) => {
                //   // O'tgan kunlar disabled
                //   return current && current < dayjs().startOf("day");
                // }}
                onChange={() => {
                  // timeEnd ni tozalash (agar timeStart o'zgarsa)
                  form.setFieldsValue({ timeEnd: null });
                }}
              />
            </Form.Item>
          </Col>

          <Col span={8}>
            <Form.Item
              name="timeEnd"
              label="End date & time"
              rules={[{ required: true, message: "Select end time" }]}
            >
              <DatePicker
                className="w-full"
                format="YYYY-MM-DD HH:mm"
                showTime={{ format: "HH:mm" }}
                // disabledDate={(current) => {
                //   const startDate = form.getFieldValue("timeStart");
                //   if (!startDate) {
                //     // Agar timeStart tanlanmagan bo'lsa, o'tgan kunlar disabled
                //     return current && current < dayjs().startOf("day");
                //   }
                //   return current && current < dayjs(startDate).startOf("day");
                // }}
                disabledTime={(current) => {
                  const startDate = form.getFieldValue("timeStart");
                  if (!startDate || !current) return {};

                  // Agar bir xil kun tanlangan bo'lsa
                  if (current.isSame(startDate, "day")) {
                    const startHour = startDate.hour();
                    const startMinute = startDate.minute();

                    return {
                      disabledHours: () => {
                        const hours = [];
                        for (let i = 0; i < startHour; i++) {
                          hours.push(i);
                        }
                        return hours;
                      },
                      disabledMinutes: (selectedHour) => {
                        if (selectedHour === startHour) {
                          const minutes = [];
                          for (let i = 0; i <= startMinute; i++) {
                            minutes.push(i);
                          }
                          return minutes;
                        }
                        return [];
                      },
                    };
                  }
                  return {};
                }}
              />
            </Form.Item>
          </Col>

          <Col span={8}>
            <Form.Item
              name="room_id"
              label="Room"
              rules={[{ required: true, message: "Select room" }]}
            >
              <Select
                placeholder="Select room"
                options={rooms.map((r) => ({ label: r.name, value: r.id }))}
                showSearch
                optionFilterProp="label"
                filterOption={(input, option) => 
                  (option?.label ?? "").toLowerCase().includes(input.toLowerCase())
                }
              />
            </Form.Item>
          </Col>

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
              <InputNumber
                min={0}
                step={10000}
                className="w-full"
                formatter={(value) =>
                  parseInt(value.replace(/[^0-9]/g, "") || 0).toLocaleString(
                    "en-US"
                  )
                }
                parser={(val) => val.replace(/[^0-9]/g, "")}
              />
            </Form.Item>
          </Col>

          <Col span={8}>
            <Form.Item
              name="prepay"
              label="Prepayment"
              rules={[{ required: true }]}
            >
              <InputNumber
                min={0}
                step={10000}
                className="w-full"
                formatter={(value) =>
                  parseInt(value.replace(/[^0-9]/g, "") || 0).toLocaleString(
                    "en-US"
                  )
                }
                parser={(val) => val.replace(/[^0-9]/g, "")}
              />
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

      <Space style={{ marginTop: 24, justifyContent: "end", width: "100%" }}>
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
          disabled={submitting}
          loading={submitting}
        >
          {id ? "Save changes" : "Add Booking"}
        </Button>
      </Space>
    </Card>
  );
};

export default BookingFormPage;
