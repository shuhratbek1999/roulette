import React, { useEffect } from "react";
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
import {
  computeDurationHours,
  RU_WEEKDAYS,
  ROOMS,
  PAYMENT_METHODS,
} from "./components/helpers";

const { Title } = Typography;

const BookingFormPage = ({ onSave, editing }) => {
  const [form] = Form.useForm();
  const navigate = useNavigate();

  useEffect(() => {
    if (editing) {
      form.setFieldsValue({
        ...editing,
        date: dayjs(editing.date),
        timeStart: dayjs(editing.start),
        timeEnd: dayjs(editing.end),
      });
    }
  }, [editing, form]);

  const handleSubmit = async () => {
    try {
      const values = await form.validateFields();
      const durationH = computeDurationHours(values.timeStart, values.timeEnd);
      const balance = Number(values.total) - Number(values.prepay || 0);
      const weekday = RU_WEEKDAYS[dayjs(values.date).day()];

      const bookingData = {
        ...values,
        id: editing ? editing.id : Date.now(),
        date: dayjs(values.date).format("YYYY-MM-DD"),
        weekday,
        start: dayjs(values.timeStart).format("YYYY-MM-DD HH:mm"),
        end: dayjs(values.timeEnd).format("YYYY-MM-DD HH:mm"),
        duration: durationH,
        balance: balance < 0 ? 0 : balance,
      };

      onSave(bookingData, editing);
      message.success(
        editing ? "Бронирование обновлено" : "Новое бронирование добавлено"
      );
    } catch (err) {
      console.log("Validation error:", err);
    }
  };

  return (
    <div>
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
            <Col span={8}>
              <Form.Item
                name="company"
                label="Company"
                rules={[{ required: true, message: "Enter company name" }]}
              >
                <Input placeholder="Enter the company name" />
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

            <Col span={8}>
              <Form.Item name="date" label="Date" rules={[{ required: true }]}>
                <DatePicker className="w-full" />
              </Form.Item>
            </Col>
            <Col span={8}>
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
            </Col>

            <Col span={8}>
              <Form.Item name="room" label="Hall" rules={[{ required: true }]}>
                <Select options={ROOMS} showSearch optionFilterProp="label" />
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
                name="status"
                label="Status"
                rules={[{ required: true }]}
              >
                <Select
                  options={[
                    { value: "new", label: "Новый" },
                    { value: "active", label: "Активный" },
                    { value: "arxiv", label: "Архив" },
                  ]}
                />
              </Form.Item>
            </Col>

            <Col span={12}>
              <Form.Item
                name="total"
                label="Total price"
                rules={[{ required: true }]}
              >
                <InputNumber min={0} step={10000} className="w-full" />
              </Form.Item>
            </Col>
            <Col span={12}>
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
    </div>
  );
};

export default BookingFormPage;