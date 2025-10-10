import React, { useEffect, useState } from "react";
import { Form, Input, Button, Upload, Tabs, message, Select, Space } from "antd";
import { PlusOutlined } from "@ant-design/icons";
import ReactQuill from "react-quill";
import "react-quill/dist/quill.snow.css";
import { useNavigate, useParams } from "react-router-dom";
import { usePost } from "../../../../hooks";

const { TabPane } = Tabs;
const { TextArea } = Input;

const FormWrap = ({ onSave, editingBlog, onCancelEdit }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [isEdit] = useState(Boolean(id));
  const { mutate, isPending } = usePost();
  const [form] = Form.useForm();
  const [activeTab, setActiveTab] = useState("uz");

  useEffect(() => {
    if (editingBlog) {
      form.setFieldsValue({
        name: {
          uz: editingBlog.name_uz,
          ru: editingBlog.name_ru,
          en: editingBlog.name_en,
        },
        content: {
          uz: editingBlog.content_uz,
          ru: editingBlog.content_ru,
          en: editingBlog.content_en,
        },
        seo_title: {
          uz: editingBlog.seo_title_uz,
          ru: editingBlog.seo_title_ru,
          en: editingBlog.seo_title_en,
        },
        seo_description: {
          uz: editingBlog.seo_description_uz,
          ru: editingBlog.seo_description_ru,
          en: editingBlog.seo_description_en,
        },
        preview: editingBlog.preview
          ? [
              {
                uid: "-1",
                name: "image.png",
                status: "done",
                url: `${import.meta.env.VITE_API_URL}${editingBlog.preview}`,
              },
            ]
          : [],
      });
    } else {
      form.resetFields();
    }
  }, [editingBlog, form]);

  const handleFinish = async (values) => {
    const formData = new FormData();

    // Faylni qo‘shish
    // const file = values.preview?.[0]?.originFileObj;
    // if (file) formData.append("preview", file);

    // // Qolgan ma'lumotlar
    // formData.append("name_uz", values.name?.uz || "");
    // formData.append("name_ru", values.name?.ru || "");
    // formData.append("name_en", values.name?.en || "");

    // formData.append("description_uz", values.description?.uz || "");
    // formData.append("description_ru", values.description?.ru || "");
    // formData.append("description_en", values.description?.en || "");

    // formData.append("work_days_uz", values.work_days?.uz || "");
    // formData.append("work_days_ru", values.work_days?.ru || "");
    // formData.append("work_days_en", values.work_days?.en || "");

    // formData.append("work_times", values.work_times || "");
    // formData.append("price", values.price || "");

    Object.entries(values).forEach(([key, value]) => {
      if (!value) return;

      if (key === "preview" && value[0]?.originFileObj) {
        formData.append(key, value[0].originFileObj);
      } else if (["name", "content", "seo_title", "seo_description"].includes(key)) {
        ["uz", "ru", "en"].forEach((lang) => {
          formData.append(`${key}_${lang}`, value[lang] || "");
        });
      } else {
        formData.append(key, value);
      }
    });

    mutate(
      {
        url: isEdit ? `/blogs/${id}` : "/blogs",
        method: isEdit ? "PATCH" : "POST",
        data: formData,
        config: { headers: { "Content-Type": "multipart/form-data" } },
      },
      {
        onSuccess: (data) => {
          message.success("Blogs saved successfully!");
          onSave?.(data.result, !!editingBlog);
          navigate("/main/blogs");
        },
        onError: () => {
          message.error("Something went wrong!");
        },
      }
    );
  };

  return (
    <Form
      form={form}
      layout="vertical"
      validateTrigger="onSubmit"
      onFinish={handleFinish}
      onFinishFailed={({ errorFields }) => {
        if (errorFields.length) {
          const firstError = errorFields[0];
          const [field, lang] = firstError.name;
          if (lang) {
            setActiveTab(lang);
          }
          form.scrollToField(firstError.name);
          message.error(
            `"${field}" fill in the field (${lang?.toUpperCase() || ""})!`
          );
        }
      }}
    >
      {/* Image upload */}
      <Form.Item
        name="preview"
        label="Image"
        valuePropName="fileList"
        getValueFromEvent={(e) => e.fileList}
        rules={
          editingBlog ? [] : [{ required: true, message: "Upload an image!" }]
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

      <Tabs activeKey={activeTab} onChange={(key) => setActiveTab(key)}>
        {/* Uzbek */}
        <TabPane tab="UZ" key="uz" forceRender>
          <Space style={{ width: "100%", display: "grid", gridTemplateColumns: "1fr 1fr" }}>
            <Form.Item
              style={{ marginBottom: "10px", }}
              name={["name", "uz"]}
              label="Title (UZ)"
              rules={[{ required: true, message: "Enter the Uzbek title!" }]}
            >
              <Input placeholder="Enter title in Uzbek" />
            </Form.Item>

            <Form.Item
              style={{ marginBottom: "10px", width: "100%" }}
              name={["seo_title", "uz"]}
              label="Seo title (UZ)"
            >
              <Select
                mode="tags"
                style={{ width: "100%" }}
                tokenSeparators={[","]}
                placeholder="Write SEO keywords and press Enter"
              />
            </Form.Item>
          </Space>

          <Form.Item
            name={["content", "uz"]}
            label="Content (UZ)"
            rules={[{ required: true, message: "Enter the Uzbek content text!" }]}
            valuePropName="value"
          >
            <ReactQuill
              theme="snow"
              style={{ height: 150, width: "100%", display: "inline-block" }}
              placeholder="Enter content text in Uzbek"
            />
          </Form.Item>

          <Form.Item
            style={{ marginBottom: "10px" }}
            name={["seo_description", "uz"]}
            label="Seo content (UZ)"
          >
            <Select
              mode="tags"
              style={{ width: "100%" }}
              tokenSeparators={[","]}
              placeholder="Write SEO keywords and press Enter"
            />
          </Form.Item>
        </TabPane>

        {/* Russian */}
        <TabPane tab="RU" key="ru" forceRender>
          <Space style={{ width: "100%", display: "grid", gridTemplateColumns: "1fr 1fr" }}>
            <Form.Item
              style={{ marginBottom: "10px", }}
              name={["name", "ru"]}
              label="Title (RU)"
              rules={[{ required: true, message: "Enter the Russian title!" }]}
            >
              <Input placeholder="Enter title in Russian" />
            </Form.Item>

            <Form.Item
              style={{ marginBottom: "10px", width: "100%" }}
              name={["seo_title", "ru"]}
              label="Seo title (RU)"
            >
              <Select
                mode="tags"
                style={{ width: "100%" }}
                tokenSeparators={[","]}
                placeholder="Write SEO keywords and press Enter"
              />
            </Form.Item>
          </Space>

          <Form.Item
            name={["content", "ru"]}
            label="Content (RU)"
            rules={[{ required: true, message: "Enter the Russian content text!" }]}
            valuePropName="value"
          >
            <ReactQuill
              theme="snow"
              style={{ height: 150, width: "100%", display: "inline-block" }}
              placeholder="Enter content text in Russian"
            />
          </Form.Item>

          <Form.Item
            style={{ marginBottom: "10px" }}
            name={["seo_description", "ru"]}
            label="Seo content (RU)"
          >
            <Select
              mode="tags"
              style={{ width: "100%" }}
              tokenSeparators={[","]}
              placeholder="Write SEO keywords and press Enter"
            />
          </Form.Item>
        </TabPane>

        {/* English */}
        <TabPane tab="EN" key="en" forceRender>
          <Space style={{ width: "100%", display: "grid", gridTemplateColumns: "1fr 1fr" }}>
            <Form.Item
              style={{ marginBottom: "10px", }}
              name={["name", "en"]}
              label="Title (EN)"
              rules={[{ required: true, message: "Enter the English title!" }]}
            >
              <Input placeholder="Enter title in English" />
            </Form.Item>

            <Form.Item
              style={{ marginBottom: "10px", width: "100%" }}
              name={["seo_title", "en"]}
              label="Seo title (EN)"
            >
              <Select
                mode="tags"
                style={{ width: "100%" }}
                tokenSeparators={[","]}
                placeholder="Write SEO keywords and press Enter"
              />
            </Form.Item>
          </Space>

          <Form.Item
            name={["content", "en"]}
            label="Content (EN)"
            rules={[{ required: true, message: "Enter the English content text!" }]}
            valuePropName="value"
          >
            <ReactQuill
              theme="snow"
              style={{ height: 150, width: "100%", display: "inline-block" }}
              placeholder="Enter content text in English"
            />
          </Form.Item>

          <Form.Item
            style={{ marginBottom: "10px" }}
            name={["seo_description", "en"]}
            label="Seo content (EN)"
          >
            <Select
              mode="tags"
              style={{ width: "100%" }}
              tokenSeparators={[","]}
              placeholder="Write SEO keywords and press Enter"
            />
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
