import React, { useState, useEffect } from "react";
import { Modal, Input, Form } from "antd";
import { YoutubeOutlined } from "@ant-design/icons";

const ModalForm = ({ open, onCancel, onSubmit, loading, editData }) => {
  const [form] = Form.useForm();
  const [link, setLink] = useState("");

  useEffect(() => {
    if (editData) {
      setLink(editData.youtube_link || "");
      form.setFieldsValue({
        title: editData.title || "",
      });
    } else {
      setLink("");
      form.resetFields();
    }
  }, [editData, open, form]);

  const handleOk = () => {
    form
      .validateFields()
      .then((values) => {
        onSubmit({ ...values, youtube_link: link });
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
          name="title"
          label="Case Title"
          rules={[{ required: true, message: "Title is required!" }]}
        >
          <Input />
        </Form.Item>

        <Form.Item
          label="YouTube Link"
          required
          tooltip="Paste a valid YouTube URL (example: https://www.youtube.com/watch?v=...)"
        >
          <Input
            value={link}
            onChange={(e) => setLink(e.target.value)}
            placeholder="Paste YouTube link..."
            prefix={<YoutubeOutlined style={{ color: "#ff4d4f" }} />}
          />
        </Form.Item>
      </Form>
    </Modal>
  );
};

export default ModalForm;