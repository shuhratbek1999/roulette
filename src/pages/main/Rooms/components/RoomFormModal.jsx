import React from "react";
import { Modal, Form, Button, Input, InputNumber, Upload, Select, Row, Col } from "antd";
import { UploadOutlined } from "@ant-design/icons";

export default function RoomFormModal({ visible, onCancel, onSubmit, initialValues }) {
  const [form] = Form.useForm();

  React.useEffect(() => {
    if (initialValues) {
      form.setFieldsValue(initialValues);
    } else {
      form.resetFields();
    }
  }, [initialValues, form]);

  return (
    <Modal
      title={initialValues ? "Редактировать зал" : "Добавить зал"}
      open={visible}
      onCancel={onCancel}
      onOk={() => {
        form
          .validateFields()
          .then((values) => {
            onSubmit(values);
            form.resetFields();
          })
          .catch(() => {});
      }}
    >
      <Form form={form} layout="vertical">
        <Form.Item
          name="name"
          label="Название зала"
          rules={[{ required: true, message: "Введите название" }]}
        >
          <Input placeholder="Напр. Конференц-зал №1" />
        </Form.Item>

        <Row gutter={16}>
          <Col span={12}>
            <Form.Item
              name="capacity"
              label="Вместимость"
              rules={[{ required: true, message: "Введите вместимость" }]}
            >
              <InputNumber min={1} className="w-full" />
            </Form.Item>
          </Col>
          <Col span={12}>
            <Form.Item name="building" label="Здание">
              <Select
                options={[
                  { value: "Building A", label: "Building A" },
                  { value: "Building B", label: "Building B" },
                ]}
              />
            </Form.Item>
          </Col>
        </Row>

        <Form.Item name="description" label="Описание">
          <Input.TextArea rows={3} placeholder="Описание зала" />
        </Form.Item>

        <Form.Item name="photo" label="Фото">
          <Upload beforeUpload={() => false} listType="picture">
            <Button icon={<UploadOutlined />}>Загрузить фото</Button>
          </Upload>
        </Form.Item>

        <Form.Item name="video" label="Видео (YouTube ссылка)">
          <Input placeholder="https://youtube.com/..." />
        </Form.Item>

        <Form.Item name="iframe" label="3D обзор (iframe)">
          <Input placeholder="<iframe ... ></iframe>" />
        </Form.Item>
      </Form>
    </Modal>
  );
}
