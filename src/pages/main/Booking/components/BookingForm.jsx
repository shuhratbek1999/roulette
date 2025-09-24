import React from "react";
import {
  Modal,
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
} from "antd";
import dayjs from "dayjs";
import {
  computeDurationHours,
  RU_WEEKDAYS,
  ROOMS,
  PAYMENT_METHODS,
} from "./helpers";

const BookingForm = ({ open, onCancel, initialValues, onSubmit }) => {
  const [form] = Form.useForm();
  const isEdit = Boolean(initialValues?.id);

  const handleOk = async () => {
    try {
      const values = await form.validateFields();
      const { date, timeStart, timeEnd, total, prepay } = values;
      const durationH = computeDurationHours(timeStart, timeEnd);
      const bal = Number(total || 0) - Number(prepay || 0);
      const weekday = RU_WEEKDAYS[dayjs(date).day()];

      onSubmit({
        ...values,
        date: dayjs(date).format("YYYY-MM-DD"),
        weekday,
        start: dayjs(timeStart).toISOString(),
        end: dayjs(timeEnd).toISOString(),
        duration: durationH,
        balance: bal < 0 ? 0 : bal,
      });
    } catch {}
  };

  return (
    <Modal
      width={860}
      title={isEdit ? "Изменить бронирование" : "Новое бронирование"}
      open={open}
      onCancel={onCancel}
      onOk={handleOk}
      okText={isEdit ? "Сохранить" : "Добавить"}
      destroyOnClose
    >
      <Form
        form={form}
        layout="vertical"
        initialValues={{
          date: initialValues?.date ? dayjs(initialValues.date) : dayjs(),
          timeStart: initialValues?.start
            ? dayjs(initialValues.start)
            : dayjs().hour(9).minute(0),
          timeEnd: initialValues?.end
            ? dayjs(initialValues.end)
            : dayjs().hour(18).minute(0),
          paymentMethod: initialValues?.paymentMethod || "Карта",
          status: initialValues?.status || "new",
          participants: initialValues?.participants || 10,
          total: initialValues?.total || 0,
          prepay: initialValues?.prepay || 0,
          room: initialValues?.room,
          company: initialValues?.company,
          client: initialValues?.client,
          phone: initialValues?.phone,
          comment: initialValues?.comment,
        }}
      >
        <Row gutter={[16, 16]}>
          <Col span={8}>
            <Form.Item name="date" label="Дата" rules={[{ required: true }]}>
              <DatePicker className="w-full" />
            </Form.Item>
          </Col>
          <Col span={8}>
            <Form.Item
              name="timeStart"
              label="Время начала"
              rules={[{ required: true }]}
            >
              <TimePicker className="w-full" format="HH:mm" />
            </Form.Item>
          </Col>
          <Col span={8}>
            <Form.Item
              name="timeEnd"
              label="Время окончания"
              rules={[{ required: true }]}
            >
              <TimePicker className="w-full" format="HH:mm" />
            </Form.Item>
          </Col>

          <Col span={8}>
            <Form.Item
              name="company"
              label="Компания"
              rules={[{ required: true }]}
            >
              <Input />
            </Form.Item>
          </Col>
          <Col span={8}>
            <Form.Item
              name="client"
              label="Клиент"
              rules={[{ required: true }]}
            >
              <Input />
            </Form.Item>
          </Col>
          <Col span={8}>
            <Form.Item
              name="phone"
              label="Телефон"
              rules={[{ required: true }]}
            >
              <Input />
            </Form.Item>
          </Col>

          <Col span={8}>
            <Form.Item name="room" label="Зал" rules={[{ required: true }]}>
              <Select options={ROOMS} showSearch optionFilterProp="label" />
            </Form.Item>
          </Col>
          <Col span={8}>
            <Form.Item
              name="participants"
              label="Кол-во участников"
              rules={[{ required: true }]}
            >
              <InputNumber min={1} className="w-full" />
            </Form.Item>
          </Col>
          <Col span={8}>
            <Form.Item
              name="status"
              label="Статус"
              rules={[{ required: true }]}
            >
              <Select
                options={[
                  { value: "new", label: "new" },
                  { value: "active", label: "active" },
                  { value: "arxiv", label: "arxiv" },
                ]}
              />
            </Form.Item>
          </Col>

          <Col span={12}>
            <Form.Item name="total" label="Сумма" rules={[{ required: true }]}>
              <InputNumber min={0} step={10000} className="w-full" />
            </Form.Item>
          </Col>
          <Col span={12}>
            <Form.Item
              name="prepay"
              label="Предоплата"
              rules={[{ required: true }]}
            >
              <InputNumber min={0} step={10000} className="w-full" />
            </Form.Item>
          </Col>
          <Col span={24}>
            <Form.Item
              name="paymentMethod"
              label="Оплата"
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
            <Form.Item name="comment" label="Комментарий">
              <Input.TextArea rows={3} />
            </Form.Item>
          </Col>
        </Row>
      </Form>
    </Modal>
  );
};

export default BookingForm;
