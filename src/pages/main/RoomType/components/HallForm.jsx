import { useEffect, useState } from "react";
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
  Card,
} from "antd";
import { PlusOutlined } from "@ant-design/icons";
import "react-quill/dist/quill.snow.css";
import axios from "axios";
import { API_URL } from "../../../../shared/env";
import { usePost } from "../../../../hooks";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import TextArea from "antd/es/input/TextArea.js";

const { TabPane } = Tabs;

const HallForm = ({ onSave }) => {
  const [form] = Form.useForm();
  const { id } = useParams();
  const navigate = useNavigate();
  const { mutate, isPending } = usePost();
  const { state } = useLocation();
  const editingRoom = state?.record;
  const [isEdit] = useState(Boolean(id));
  const [activeTab, setActiveTab] = useState("uz");
  const [services, setServices] = useState([]);

  const stripHtml = (html) => {
    const temp = document.createElement("div");
    temp.innerHTML = html;
    return temp.textContent || temp.innerText || "";
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [serviceRes] = await Promise.all([
          // axios.get(`${API_URL}/room-types`),
          // axios.get(`${API_URL}/buildings/get`),
          axios.get(`${API_URL}/services/get`),
        ]);
        setServices(serviceRes.data?.result || []);
      } catch (err) {
        console.error("API Error:", err);
        message.error("Ma'lumotlarni yuklashda xatolik!");
      }
    };
    fetchData();
  }, []);

  useEffect(() => {
    if (editingRoom) {
      const initialValues = {
        name: editingRoom.name,
        capacity_min: editingRoom.capacity_min,
        capacity_max: editingRoom.capacity_max,
        hourly_price: editingRoom.hourly_price,
        daily_price: editingRoom.daily_price,
        square: editingRoom.square,
        virtualization_link: editingRoom.virtualization_link,
        room_type_id: editingRoom.room_type_id,
        building_id: editingRoom.building_id,
        services_ids:
          editingRoom.ServicesOnRoomTypes?.map((s) => s.service.id) || [],
        ceo_title_uz: editingRoom.ceo_title_uz,
        ceo_title_ru: editingRoom.ceo_title_ru,
        ceo_title_en: editingRoom.ceo_title_en,
        ceo_description_uz: editingRoom.ceo_description_uz,
        ceo_description_ru: editingRoom.ceo_description_ru,
        ceo_description_en: editingRoom.ceo_description_en,
      };

      if (editingRoom.preview) {
        initialValues.preview = [
          {
            uid: "-1",
            name: "preview.jpg",
            status: "done",
            url: `${API_URL}${editingRoom.preview}`,
          },
        ];
      }

      if (
        editingRoom.gallery &&
        Array.isArray(editingRoom.gallery) &&
        editingRoom.gallery.length > 0
      ) {
        initialValues.gallery = editingRoom.gallery.map((img, i) => ({
          uid: `gallery-${i}`,
          name: `image-${i}.jpg`,
          status: "done",
          url: `${API_URL}${img.link || img}`,
          response: img.link || img,
        }));
      }

      form.setFieldsValue(initialValues);
    }
  }, [editingRoom, form]);

  const uploadProps = {
    beforeUpload: (file) => {
      const allowed = ["image/png", "image/jpeg", "image/jpg", "image/webp"];
      if (!allowed.includes(file.type)) {
        message.error("Faqat PNG, JPG yoki WEBP formatga ruxsat berilgan!");
        return Upload.LIST_IGNORE;
      }
      return false;
    },
  };

  // Submit
  const onFinish = async (values) => {
    // --- Description validation ---
    const langs = ["uz", "ru", "en"];
    for (let lang of langs) {
      const desc = values[`description_${lang}`];
      const cleanDesc = stripHtml(desc);
      if (!cleanDesc || cleanDesc.trim() === "") {
        setActiveTab(lang);
        message.warning(
          `Iltimos, description (${lang.toUpperCase()}) ni to'ldiring!`
        );
        return;
      }
    }

    const formData = new FormData();

    // --- Preview ---
    if (values.preview?.[0]) {
      const file = values.preview[0];
      if (file.originFileObj) {
        formData.append("preview", file.originFileObj);
      } else if (file.url) {
        const blob = await fetch(file.url).then((res) => res.blob());
        const existingFile = new File([blob], "existing-preview.jpg", {
          type: blob.type,
        });
        formData.append("preview", existingFile);
      }
    }

    if (values.gallery?.length) {
      for (const file of values.gallery) {
        if (file.originFileObj) {
          formData.append("gallery", file.originFileObj);
        } else if (file.url) {
          const blob = await fetch(file.url).then((res) => res.blob());
          const filename = file.name || `existing-${Date.now()}.jpg`;
          const existingFile = new File([blob], filename, { type: blob.type });
          formData.append("gallery", existingFile);
        }
      }
    }

    formData.append("name", values.name || "");
    formData.append("capacity_min", values.capacity_min || "");
    formData.append("capacity_max", values.capacity_max || "");
    formData.append("hourly_price", values.hourly_price || "");
    formData.append("daily_price", values.daily_price || "");
    formData.append("square", values.square || "");
    formData.append("virtualization_link", values.virtualization_link || "");
    formData.append("room_type_id", values.room_type_id || "");
    formData.append("building_id", values.building_id || "");

    langs.forEach((lang) => {
      // formData.append(`description_${lang}`, values[`description_${lang}`] || "");
      formData.append(`ceo_title_${lang}`, values[`ceo_title_${lang}`] || "");
      formData.append(
        `ceo_description_${lang}`,
        values[`ceo_description_${lang}`] || ""
      );
    });

    if (Array.isArray(values.services_ids) && values.services_ids.length > 0) {
      for (const serviceId of values.services_ids) {
        formData.append("services_ids", serviceId);
      }
    }

    // --- Debug uchun ---
    console.log("FormData contents:");
    for (let [key, val] of formData.entries()) {
      console.log(key, val);
    }

    const token = localStorage.getItem("token");

    mutate(
      {
        url: isEdit ? `/room-types/${id}` : "/room-types",
        method: isEdit ? "PATCH" : "POST",
        data: formData,
        config: {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "multipart/form-data",
          },
        },
      },
      {
        onSuccess: (data) => {
          message.success(
            isEdit ? "Room yangilandi!" : "Room muvaffaqiyatli saqlandi!"
          );
          form.resetFields();
          onSave?.(data?.result);
          navigate("/main/room-types");
        },
        onError: (error) => {
          console.error("Submit error:", error);
          message.error(error?.response?.data?.message || "Xatolik yuz berdi!");
        },
      }
    );
  };

  return (
    <Card title={isEdit ? "Edit Hall" : "Create Hall"}>
      <Form layout="vertical" form={form} onFinish={onFinish}>
        {/* Preview */}
        <Form.Item
          name="preview"
          label="Preview Image"
          valuePropName="fileList"
          getValueFromEvent={(e) => (Array.isArray(e) ? e : e?.fileList)}
          rules={[{ required: true }]}
        >
          <Upload listType="picture-card" maxCount={1} {...uploadProps}>
            <div>
              <PlusOutlined />
              <div style={{ marginTop: 8 }}>Upload</div>
            </div>
          </Upload>
        </Form.Item>
        {/* Gallery */}
        <Form.Item
          name="gallery"
          label="Gallery"
          valuePropName="fileList"
          getValueFromEvent={(e) => (Array.isArray(e) ? e : e?.fileList)}
          rules={[{ required: true }]}
        >
          <Upload listType="picture-card" multiple {...uploadProps}>
            <div>
              <PlusOutlined />
              <div style={{ marginTop: 8 }}>Upload</div>
            </div>
          </Upload>
        </Form.Item>
        {/* Basic Info */}
        <Row gutter={16}>
          <Col span={8}>
            <Form.Item name="name" label="Name" rules={[{ required: true }]}>
              <Input placeholder="Premium Event Zone" />
            </Form.Item>
          </Col>
          <Col span={8}>
            <Form.Item
              name="capacity_min"
              label="Min Capacity"
              rules={[{ required: true }]}
            >
              <InputNumber min={1} style={{ width: "100%" }} />
            </Form.Item>
          </Col>
          <Col span={8}>
            <Form.Item
              name="capacity_max"
              label="Max Capacity"
              rules={[{ required: true }]}
            >
              <InputNumber min={1} style={{ width: "100%" }} />
            </Form.Item>
          </Col>
        </Row>
        <Row gutter={16}>
          <Col span={8}>
            <Form.Item
              name="hourly_price"
              label="Hourly Price"
              rules={[{ required: true }]}
            >
              <InputNumber min={1} style={{ width: "100%" }} addonAfter="UZS" />
            </Form.Item>
          </Col>
          <Col span={8}>
            <Form.Item
              name="daily_price"
              label="Daily Price"
              rules={[{ required: true }]}
            >
              <InputNumber min={1} style={{ width: "100%" }} addonAfter="UZS" />
            </Form.Item>
          </Col>
          <Col span={8}>
            <Form.Item
              name="square"
              label="Square (m²)"
              rules={[{ required: true }]}
            >
              <InputNumber min={1} style={{ width: "100%" }} />
            </Form.Item>
          </Col>
        </Row>
        <Form.Item name="virtualization_link" label="Virtualization Link">
          <Input placeholder="https://aaa.com/afsdfsad" />
        </Form.Item>
        Ceo Tabs
        <Tabs activeKey={activeTab} onChange={setActiveTab}>
          {["uz", "ru", "en"].map((lang) => (
            <TabPane tab={lang.toUpperCase()} key={lang}>
              <Form.Item
                name={`ceo_title_${lang}`}
                label={`CEO Title (${lang})`}
              >
                <Input placeholder={"Ceo Title " + lang.toUpperCase()} />
              </Form.Item>
              <Form.Item
                name={`ceo_description_${lang}`}
                label={`CEO Description (${lang})`}
              >
                <TextArea></TextArea>
              </Form.Item>
            </TabPane>
          ))}
        </Tabs>
        <Row gutter={16}>
          {/*<Col span={8}>*/}
          {/*  <Form.Item*/}
          {/*    name="room_type_id"*/}
          {/*    label="Room Type"*/}
          {/*    rules={[{ required: true }]}*/}
          {/*  >*/}
          {/*    <Select*/}
          {/*      placeholder="Tanlang"*/}
          {/*      options={roomTypes.map((r) => ({ label: r.name, value: r.id }))}*/}
          {/*    />*/}
          {/*  </Form.Item>*/}
          {/*</Col>*/}
          {/*<Col span={8}>*/}
          {/*  <Form.Item*/}
          {/*    name="building_id"*/}
          {/*    label="Building"*/}
          {/*    rules={[{ required: true }]}*/}
          {/*  >*/}
          {/*    <Select*/}
          {/*      placeholder="Tanlang"*/}
          {/*      options={buildings.map((b) => ({ label: b.name, value: b.id }))}*/}
          {/*    />*/}
          {/*  </Form.Item>*/}
          {/*</Col>*/}
          <Col span={8}>
            <Form.Item
              name="services_ids"
              label="Services"
              rules={[{ required: true }]}
            >
              <Select
                mode="multiple"
                placeholder="Tanlang"
                showSearch
                optionFilterProp="label"
                filterOption={(input, option) =>
                  (option?.label ?? "")
                    .toLowerCase()
                    .includes(input.toLowerCase())
                }
                options={services.map((s) => ({
                  label: s.name_uz,
                  value: s.id,
                }))}
              />
            </Form.Item>
          </Col>
        </Row>
        <Button type="primary" htmlType="submit" loading={isPending}>
          {isEdit ? "Update" : "Add"}
        </Button>
        <Button
          style={{ marginLeft: 8 }}
          onClick={() => navigate("/main/room-types")}
        >
          Cancel
        </Button>
      </Form>
    </Card>
  );
};

export default HallForm;
