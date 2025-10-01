import React, { useEffect, useState } from "react";
import { Form, Input, InputNumber, Button, Upload, Tabs, message } from "antd";
import { PlusOutlined } from "@ant-design/icons";

const { TabPane } = Tabs;

const HallForm = ({ onSave, editingHall, onCancelEdit }) => {
  const [form] = Form.useForm();
  const [activeTab, setActiveTab] = useState("uz");

  useEffect(() => {
    if (editingHall) {
      form.setFieldsValue({
        title: {
          uz: editingHall.title?.uz,
          ru: editingHall.title?.ru,
          en: editingHall.title?.en,
        },
        capacity: editingHall.capacity,
        size: editingHall.size,
        image: [
          {
            uid: "-1",
            url: editingHall.image,
            name: "image.png",
          },
        ],
      });
    } else {
      form.resetFields();
    }
  }, [editingHall, form]);

  const onFinish = (values) => {
    const newHall = {
      ...values,
      id: editingHall ? editingHall.id : Date.now(),
      image: values.image?.[0]?.url || values.image?.[0]?.thumbUrl,
    };
    onSave(newHall, !!editingHall);
    form.resetFields();
  };

  const onFinishFailed = ({ errorFields }) => {
    if (errorFields.length > 0) {
      const firstError = errorFields[0].name;
      if (firstError[0] === "title") {
        setActiveTab(firstError[1]); 
      }

      message.error(errorFields[0].errors[0], 3); // 3s show
    }
  };

  return (
    <Form
      form={form}
      layout="vertical"
      onFinish={onFinish}
      onFinishFailed={onFinishFailed}
    >
      <Form.Item
        name="image"
        label="Image"
        valuePropName="fileList"
        getValueFromEvent={(e) => e.fileList}
        rules={
          editingHall ? [] : [{ required: true, message: "Upload a picture!" }]
        }
      >
        <Upload
          listType="picture-card"
          beforeUpload={(file) => {
            const allowedTypes = [
              "image/png",
              "image/jpeg",
              "image/jpg",
              "image/svg+xml",
              "image/webp",
            ];

            if (!allowedTypes.includes(file.type)) {
              message.error("Only PNG, JPG, SVG or WEBP format is allowed!");
              return Upload.LIST_IGNORE; 
            }

            return false;
          }}
          maxCount={1}
        >
          <div>
            <PlusOutlined />
            <div style={{ marginTop: 8 }}>Upload</div>
          </div>
        </Upload>
      </Form.Item>

      <Tabs activeKey={activeTab} onChange={setActiveTab}>
        <TabPane tab="UZ" key="uz" forceRender>
          <Form.Item
            name={["title", "uz"]}
            label="Title (uz)"
            rules={[{ required: true, message: "Enter a title (uz)!" }]}
          >
            <Input placeholder="Enter the title"  />
          </Form.Item>
        </TabPane>
        <TabPane tab="RU" key="ru" forceRender>
          <Form.Item
            name={["title", "ru"]}
            label="Title (ru)"
            rules={[{ required: true, message: "Enter a title (ru)!" }]}
          >
            <Input placeholder="Enter the title"  />
          </Form.Item>
        </TabPane>
        <TabPane tab="EN" key="en" forceRender>
          <Form.Item
            name={["title", "en"]}
            label="Title (en)"
            rules={[{ required: true, message: "Enter a title (en)!" }]}
          >
            <Input placeholder="Enter the title"  />
          </Form.Item>
        </TabPane>
      </Tabs>

      <Form.Item
        name="capacity"
        label="People number"
        rules={[{ required: true, message: "Enter the number of people!" }]}
      >
        <InputNumber style={{ width: "100%" }} placeholder="For example: 200" />
      </Form.Item>

      <Form.Item
        name="size"
        label="Room size (m2)"
        rules={[{ required: true, message: "Enter the size!" }]}
      >
        <InputNumber style={{ width: "100%" }} placeholder="For example: 210" />
      </Form.Item>

      <Button type="primary" htmlType="submit">
        {editingHall ? "Update" : "Add"}
      </Button>
      {editingHall && (
        <Button style={{ marginLeft: 8 }} onClick={onCancelEdit}>
          Bekor qilish
        </Button>
      )}
    </Form>
  );
};

export default HallForm;
