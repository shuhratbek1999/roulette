import React, { useEffect, useState } from "react";
import { Form, Input, Button, Upload, Tabs, message } from "antd";
import { PlusOutlined } from "@ant-design/icons";
import ReactQuill from "react-quill";
import "react-quill/dist/quill.snow.css";

const { TabPane } = Tabs;
const { TextArea } = Input;

const FormWrap = ({ onSave, editingBlog, onCancelEdit }) => {
  const [form] = Form.useForm();
  const [activeTab, setActiveTab] = useState("uz");

  useEffect(() => {
    if (editingBlog) {
      form.setFieldsValue({
        title: editingBlog.title,
        description: editingBlog.description,
        body: editingBlog.body,
        image: [
          {
            uid: "-1",
            url: editingBlog.image,
            name: "image.png",
          },
        ],
      });
    } else {
      form.resetFields();
    }
  }, [editingBlog, form]);

  const onFinish = (values) => {
    const newBlog = {
      ...values,
      id: editingBlog ? editingBlog.id : Date.now(),
      date: editingBlog ? editingBlog.date : new Date().toLocaleDateString(),
      image: values.image?.[0]?.url || values.image?.[0]?.thumbUrl,
    };
    onSave(newBlog, !!editingBlog);
    form.resetFields();
    message.success(
      editingBlog ? "Blog updated successfully!" : "Blog added successfully!",
      3
    );
  };

  const onFinishFailed = ({ errorFields }) => {
    if (errorFields.length) {
      const firstError = errorFields[0];
      const [field, lang] = firstError.name;

      setActiveTab(lang);

      message.error(`Please fill "${field}" field (${lang.toUpperCase()})!`, 3);
    }
  };

  return (
    <Form
      form={form}
      layout="vertical"
      validateTrigger="onSubmit"
      onFinish={onFinish}
      onFinishFailed={onFinishFailed}
    >
      {/* Image upload */}
      <Form.Item
        name="image"
        label="Image"
        valuePropName="fileList"
        getValueFromEvent={(e) => e.fileList}
        rules={editingBlog ? [] : [{ required: true, message: "Upload an image!" }]}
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

      <Tabs activeKey={activeTab} onChange={(key) => setActiveTab(key)}>
        {/* Uzbek */}
        <TabPane tab="UZ" key="uz" forceRender>
          <Form.Item
            style={{ marginBottom: "10px" }}
            name={["title", "uz"]}
            label="Title (UZ)"
            rules={[{ required: true, message: "Enter the Uzbek title!" }]}
          >
            <Input placeholder="Enter title in Uzbek" />
          </Form.Item>
          <Form.Item
            style={{ marginBottom: "10px" }}
            name={["description", "uz"]}
            label="Description (UZ)"
            rules={[{ required: true, message: "Enter the Uzbek description!" }]}
          >
            <Input placeholder="Enter description in Uzbek" />
          </Form.Item>
          <Form.Item
            name={["body", "uz"]}
            label="Body (UZ)"
            rules={[{ required: true, message: "Enter the Uzbek body text!" }]}
            valuePropName="value"
          >
            <ReactQuill theme="snow" style={{ height: 150, width: "100%", display: "inline-block" }} placeholder="Enter body text in Uzbek" />
          </Form.Item>
        </TabPane>

        {/* Russian */}
        <TabPane tab="RU" key="ru" forceRender>
          <Form.Item
            style={{ marginBottom: "10px" }}
            name={["title", "ru"]}
            label="Title (RU)"
            rules={[{ required: true, message: "Enter the Russian title!" }]}
          >
            <Input placeholder="Enter title in Russian" />
          </Form.Item>
          <Form.Item
            style={{ marginBottom: "10px" }}
            name={["description", "ru"]}
            label="Description (RU)"
            rules={[{ required: true, message: "Enter the Russian description!" }]}
          >
            <Input placeholder="Enter description in Russian" />
          </Form.Item>
          <Form.Item
            name={["body", "ru"]}
            label="Body (RU)"
            rules={[{ required: true, message: "Enter the Russian body text!" }]}
            valuePropName="value"
          >
            <ReactQuill theme="snow" style={{ height: 150, width: "100%", display: "inline-block" }} placeholder="Enter body text in Russian" />
          </Form.Item>
        </TabPane>

        {/* English */}
        <TabPane tab="EN" key="en" forceRender>
          <Form.Item
            style={{ marginBottom: "10px" }}
            name={["title", "en"]}
            label="Title (EN)"
            rules={[{ required: true, message: "Enter the English title!" }]}
          >
            <Input placeholder="Enter title in English" />
          </Form.Item>
          <Form.Item
            style={{ marginBottom: "10px" }}
            name={["description", "en"]}
            label="Description (EN)"
            rules={[{ required: true, message: "Enter the English description!" }]}
          >
            <Input placeholder="Enter description in English" />
          </Form.Item>
          <Form.Item
            name={["body", "en"]}
            label="Body (EN)"
            rules={[{ required: true, message: "Enter the English body text!" }]}
            valuePropName="value"
          >
            <ReactQuill theme="snow" style={{ height: 150, width: "100%", display: "inline-block" }} placeholder="Enter body text in English" />
          </Form.Item>
        </TabPane>
      </Tabs>

      <Button type="primary" htmlType="submit">
        {editingBlog ? "Update" : "Add"}
      </Button>
      {editingBlog && (
        <Button style={{ marginLeft: 8 }} onClick={onCancelEdit}>
          Cancel
        </Button>
      )}
    </Form>
  );
};

export default FormWrap;
