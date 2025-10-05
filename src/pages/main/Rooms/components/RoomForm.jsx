import React, { useEffect, useState } from "react";
import {
  Form,
  Input,
  InputNumber,
  Button,
  Upload,
  Tabs,
  message,
  Row,
  Col,
  Select,
} from "antd";
import { PlusOutlined } from "@ant-design/icons";

const { TabPane } = Tabs;

const RoomForm = ({ onSave, editingHall, onCancelEdit }) => {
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
        opportunities: editingHall.opportunities || [],
        size: editingHall.size,
        building: editingHall.building,
        image: [
          {
            uid: "-1",
            url: editingHall.image,
            name: "image.png",
          },
        ],
        gallery: editingHall.gallery?.map((url, i) => ({
          uid: String(i),
          url,
          name: `gallery-${i}`,
        })),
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
      gallery: values.gallery?.map((f) => f.url || f.thumbUrl) || [],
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
      message.error(errorFields[0].errors[0], 3);
    }
  };

  const uploadProps = {
    beforeUpload: (file) => {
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
      return false; // prevent auto upload
    },
  };

  return (
    <Form
      form={form}
      layout="vertical"
      onFinish={onFinish}
      onFinishFailed={onFinishFailed}
    >
      {/* Bosh banner */}
      <Form.Item
        name="image"
        label="Banner upload"
        valuePropName="fileList"
        getValueFromEvent={(e) => e.fileList}
        rules={
          editingHall ? [] : [{ required: true, message: "Upload a picture!" }]
        }
      >
        <Upload listType="picture-card" maxCount={1} {...uploadProps}>
          <div>
            <PlusOutlined />
            <div style={{ marginTop: 8 }}>Upload</div>
          </div>
        </Upload>
      </Form.Item>

      {/* Til bo‘yicha nomlar */}
      <Tabs activeKey={activeTab} onChange={setActiveTab}>
        <TabPane tab="UZ" key="uz" forceRender>
          <Form.Item
            name={["title", "uz"]}
            label="Title (uz)"
            rules={[{ required: true, message: "Enter a title (uz)!" }]}
          >
            <Input placeholder="Enter the title" />
          </Form.Item>
        </TabPane>
        <TabPane tab="RU" key="ru" forceRender>
          <Form.Item
            name={["title", "ru"]}
            label="Title (ru)"
            rules={[{ required: true, message: "Enter a title (ru)!" }]}
          >
            <Input placeholder="Enter the title" />
          </Form.Item>
        </TabPane>
        <TabPane tab="EN" key="en" forceRender>
          <Form.Item
            name={["title", "en"]}
            label="Title (en)"
            rules={[{ required: true, message: "Enter a title (en)!" }]}
          >
            <Input placeholder="Enter the title" />
          </Form.Item>
        </TabPane>
      </Tabs>

      <Row gutter={16}>
        <Col span={12}>
          {/* Imkoniyatlar listi */}
          <Form.Item
            name="opportunities"
            label="Opportunities"
            rules={[{ required: true, message: "Select at least one option!" }]}
          >
            <Select
              mode="multiple"
              placeholder="Choose opportunities"
              options={[
                { value: "wifi", label: "Wi-Fi" },
                { value: "projector", label: "Projector" },
                { value: "sound", label: "Sound System" },
                { value: "ac", label: "Air Conditioner" },
              ]}
            />
          </Form.Item>
        </Col>
        <Col span={12}>
          <Form.Item name="building" label="Building">
            <Select
              options={[
                { value: "Building A", label: "Building A" },
                { value: "Building B", label: "Building B" },
              ]}
            />
          </Form.Item>
        </Col>
      </Row>

      <Row gutter={16}>
        <Col span={12}>
          {/* People number */}
          <Form.Item
            name="capacity"
            label="People number"
            rules={[{ required: true, message: "Enter the number of people!" }]}
          >
            <InputNumber
              style={{ width: "100%" }}
              placeholder="For example: 200"
            />
          </Form.Item>
        </Col>
        <Col span={12}>
          {/* Room size */}
          <Form.Item
            name="size"
            label="Room size (m2)"
            rules={[{ required: true, message: "Enter the size!" }]}
          >
            <InputNumber
              style={{ width: "100%" }}
              placeholder="For example: 210"
            />
          </Form.Item>
        </Col>
      </Row>

      <Row gutter={16}>
        <Col span={12}>
          {/* Price Room */}
          <Form.Item
            name="price"
            label="Room price (per hour)"
            rules={[{ required: true, message: "Enter the price for 1 hour!" }]}
          >
            <InputNumber
              style={{ width: "100%" }}
              min={1}
              placeholder="For example: 500000"
              addonAfter="UZS"
            />
          </Form.Item>
        </Col>
        <Col span={12}>
          <Form.Item name="iframe" label="3D обзор (iframe)">
            <Input placeholder="<iframe ... ></iframe>" />
          </Form.Item>
        </Col>
      </Row>

      {/* SEO keys */}
      <Form.Item
        name="seoKeys"
        label="SEO Keywords"
        rules={[{ required: true, message: "Enter at least one SEO keyword!" }]}
      >
        <Select
          mode="tags"
          style={{ width: "100%" }}
          tokenSeparators={[","]}
          placeholder="Write SEO keywords and press Enter"
        />
      </Form.Item>

      {/* Uplad room gallery */}
      <Form.Item
        name="gallery"
        label="Room gallery"
        valuePropName="fileList"
        getValueFromEvent={(e) => e.fileList}
      >
        <Upload listType="picture-card" multiple {...uploadProps}>
          <div>
            <PlusOutlined />
            <div style={{ marginTop: 8 }}>Upload</div>
          </div>
        </Upload>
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

export default RoomForm;