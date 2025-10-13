import React, { useState, useEffect } from "react";
import { Modal, Input, Form } from "antd";
import { YoutubeOutlined } from "@ant-design/icons";

const ModalForm = ({ open, onCancel, onSubmit, loading, editData }) => {
  const [form] = Form.useForm();

  useEffect(() => {
    if (editData) {
      form.setFieldsValue({
        name: editData.name || "",
      });
    } else {
      form.resetFields();
    }
  }, [editData, open, form]);

  const handleOk = () => {
    form
      .validateFields()
      .then((values) => {
        onSubmit({ ...values });
      })
      .catch((info) => {
        console.log("Validate Failed:", info);
      });
  };

  return (
    <Modal
      title={editData ? "Edit Cases" : "Add Cases"}
      open={open}
      onCancel={onCancel}
      onOk={handleOk}
      okText={editData ? "Save Changes" : "Add Cases"}
      confirmLoading={loading}
      destroyOnClose
    >
      <Form form={form} layout="vertical">
        <Form.Item
          name="name"
          label="Room type name"
          rules={[{ required: true, message: "Room type is required!" }]}
        >
          <Input />
        </Form.Item>
      </Form>
    </Modal>
  );
};

export default ModalForm;