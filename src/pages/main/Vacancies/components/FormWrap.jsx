import React, { useEffect, useState } from "react";
import { Form, Input, Button, Upload, Tabs, message, InputNumber } from "antd";
import { PlusOutlined } from "@ant-design/icons";
import { usePost } from "../../../../hooks";
import { useParams, useNavigate } from "react-router-dom";
import ReactQuill from "react-quill";
import "react-quill/dist/quill.snow.css";

const { TabPane } = Tabs;

const FormWrap = ({ onSave, editingVacancy, onCancelEdit }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [isEdit] = useState(Boolean(id));
  const { mutate, isPending } = usePost();
  const [form] = Form.useForm();
  const [activeTab, setActiveTab] = useState("uz");

  useEffect(() => {
    if (editingVacancy) {
      form.setFieldsValue({
        name: {
          uz: editingVacancy.name_uz,
          ru: editingVacancy.name_ru,
          en: editingVacancy.name_en,
        },
        description: {
          uz: editingVacancy.description_uz,
          ru: editingVacancy.description_ru,
          en: editingVacancy.description_en,
        },
        work_days: {
          uz: editingVacancy.work_days_uz,
          ru: editingVacancy.work_days_ru,
          en: editingVacancy.work_days_en,
        },
        work_times: editingVacancy.work_times,
        price: editingVacancy.price,
        preview: editingVacancy.preview
          ? [
              {
                uid: "-1",
                name: "image.png",
                status: "done",
                url: `${import.meta.env.VITE_API_URL}${editingVacancy.preview}`,
              },
            ]
          : [],
      });
    } else {
      form.resetFields();
    }
  }, [editingVacancy, form]);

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
      }
      else if (["name", "description", "work_days"].includes(key)) {
        ["uz", "ru", "en"].forEach((lang) => {
          formData.append(`${key}_${lang}`, value[lang] || "");
        });
      }
      else {
        formData.append(key, value);
      }
    });

    mutate(
      {
        url: isEdit ? `/vacancies/${id}` : "/vacancies",
        method: isEdit ? "PATCH" : "POST",
        data: formData,
        config: { headers: { "Content-Type": "multipart/form-data" } },
      },
      {
        onSuccess: (data) => {
          message.success("Vacancy saved successfully!");
          onSave?.(data.result, !!editingVacancy);
          navigate("/main/vacancies");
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
        label="Vacancy photo"
        valuePropName="fileList"
        getValueFromEvent={(e) => e?.fileList}
        rules={[
          {
            required: !editingVacancy,
            message: "Upload a picture!",
          },
        ]}
      >
        <Upload
          listType="picture-card"
          beforeUpload={(file) => {
            const allowedTypes = [
              "image/png",
              "image/jpeg",
              "image/jpg",
              "image/webp",
            ];
            if (!allowedTypes.includes(file.type)) {
              message.error("Faqat PNG, JPG yoki WEBP format!");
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

      {/* Price */}
      <Form.Item
        name="price"
        label="Price"
        rules={[{ required: true, message: "Price is required!" }]}
      >
        <Input placeholder="For example: от 12 млн. сум" />
      </Form.Item>

      <Form.Item
        name="work_times"
        label="Work Times"
        rules={[{ required: true, message: "Work Times is required!" }]}
      >
        <Input placeholder="For example: 09:00 - 18:00" />
      </Form.Item>

      {/* Multilang Tabs */}
      <Tabs activeKey={activeTab} onChange={(key) => setActiveTab(key)}>
        {["uz", "ru", "en"].map((lang) => (
          <TabPane tab={lang.toUpperCase()} key={lang} forceRender>
            <Form.Item
              style={{ marginBottom: 20 }}
              name={["name", lang]}
              label={`Name (${lang.toUpperCase()})`}
              rules={[{ required: true, message: `Name (${lang}) required!` }]}
            >
              <Input placeholder={`Name in ${lang.toUpperCase()}`} />
            </Form.Item>

            <Form.Item
              style={{ marginBottom: 20 }}
              name={["work_days", lang]}
              label={`Work Days (${lang.toUpperCase()})`}
              rules={[
                { required: true, message: `Work Days (${lang}) required!` },
              ]}
            >
              <Input placeholder={`Пн - Сб (${lang.toUpperCase()})`} />
            </Form.Item>

            <Form.Item
              name={["description", lang]}
              label={`Description (${lang.toUpperCase()})`}
              rules={[
                { required: true, message: `Description (${lang}) required!` },
              ]}
              valuePropName="value"
              getValueFromEvent={(content) => content}
            >
              <ReactQuill
                style={{ height: 150, width: "100%", display: "inline-block" }}
                theme="snow"
                placeholder={`Description in ${lang.toUpperCase()}`}
              />
            </Form.Item>
          </TabPane>
        ))}
      </Tabs>

      <Button type="primary" htmlType="submit" loading={isPending}>
        {editingVacancy ? "Update" : "Add"}
      </Button>

      {editingVacancy && (
        <Button style={{ marginLeft: 8 }} onClick={onCancelEdit}>
          Cancel
        </Button>
      )}
    </Form>
  );
};

export default FormWrap;
