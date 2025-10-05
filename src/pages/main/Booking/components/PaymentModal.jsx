import React from "react";
import { Modal, Form, InputNumber, DatePicker, Select } from "antd";

const PaymentModal = ({ open, onCancel, onSubmit, booking, form }) => {
  return (
    <Modal
      open={open}
      onCancel={onCancel}
      onOk={onSubmit}
      title={`To‘lov: ${booking?.company}`}
      okText="Saqlash"
      cancelText="Bekor qilish"
    >
      <Form layout="vertical" form={form}>
        <Form.Item
          name="amount"
          label="To‘lov summasi"
          rules={[{ required: true, message: "Summani kiriting" }]}
        >
          <InputNumber style={{ width: "100%" }} min={0} />
        </Form.Item>
        <Form.Item
          name="date"
          label="To‘lov sanasi"
          rules={[{ required: true, message: "Sanani tanlang" }]}
        >
          <DatePicker style={{ width: "100%" }} />
        </Form.Item>
        <Form.Item
          name="method"
          label="To‘lov usuli"
          rules={[{ required: true, message: "To‘lov usulini tanlang" }]}
        >
          <Select placeholder="Tanlang">
            <Select.Option value="Payme">Payme</Select.Option>
            <Select.Option value="Click">Click</Select.Option>
            <Select.Option value="Karta">Karta</Select.Option>
            <Select.Option value="Naqd">Naqd</Select.Option>
          </Select>
        </Form.Item>
      </Form>
    </Modal>
  );
};

export default PaymentModal;
