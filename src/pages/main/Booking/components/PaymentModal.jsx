import React from "react";
import { Modal, Form, InputNumber, Select, message } from "antd";
import axios from "axios";
import { API_URL } from "../../../../shared/env";

const PaymentModal = ({ open, onCancel, booking, form, refetch }) => {
  const handleSubmit = async () => {
    try {
      const values = await form.validateFields();

      const payload = {
        amount: values.amount,
        transaction_method: values.method,
      };

      const token = localStorage.getItem("token");

      const response = await axios.post(
        `${API_URL}/reservations/payment/${booking?.id}`,
        payload,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      if (response.status === 200 || response.status === 201) {
        message.success("To‘lov muvaffaqiyatli saqlandi!");
        form.resetFields();
        onCancel();
        if (refetch) {
          refetch();
        }
      }
    } catch (error) {
      console.error("To‘lov yuborishda xatolik:", error);
      message.error(
        error.response?.data?.message ||
          "To‘lovni saqlashda xatolik yuz berdi!"
      );
    }
  };

  return (
    <Modal
      open={open}
      onCancel={onCancel}
      onOk={handleSubmit}
      title={`To‘lov: ${booking?.company_name || "Noma’lum kompaniya"}`}
      okText="Saqlash"
      cancelText="Bekor qilish"
    >
      <Form layout="vertical" form={form}>
        <Form.Item
          name="amount"
          label="To‘lov summasi"
          rules={[{ required: true, message: "Summani kiriting" }]}
        >
          <InputNumber
            style={{ width: "100%" }}
            min={0}
            placeholder="Masalan: 1000"
          />
        </Form.Item>

        <Form.Item
          name="method"
          label="To‘lov usuli"
          rules={[{ required: true, message: "To‘lov usulini tanlang" }]}
        >
          <Select placeholder="Tanlang">
            <Select.Option value="online">Online</Select.Option>
            <Select.Option value="cash">Cash</Select.Option>
            <Select.Option value="transfer">Transfer</Select.Option>
          </Select>
        </Form.Item>
      </Form>
    </Modal>
  );
};

export default PaymentModal;