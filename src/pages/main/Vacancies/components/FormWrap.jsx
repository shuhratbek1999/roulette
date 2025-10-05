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
        title: editingVacancy.title,
        description: editingVacancy.description,
        workTime: editingVacancy.workTime,
        price: editingVacancy.price,
        image: [
          {
            uid: "-1",
            url: editingVacancy.image,
            name: "image.png",
          },
        ],
      });
    } else {
      form.resetFields();
    }
  }, [editingVacancy, form]);

  const handleFinish = async (values) => {
    mutate(
      {
        url: isEdit ? `/vacancies/update/${id}` : "/vacancies/create",
        method: isEdit ? "PUT" : "POST",
        data: values,
      },
      {
        onSuccess: (data) => {
          const newVacancy = {
            ...values,
            id: editingVacancy ? editingVacancy.id : Date.now(),
            date: editingVacancy
              ? editingVacancy.date
              : new Date().toLocaleDateString(),
            image: values.image?.[0]?.url || values.image?.[0]?.thumbUrl,
          };
          onSave(newVacancy, !!editingVacancy);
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
        name="image"
        label="Vacancy photo"
        valuePropName="fileList"
        getValueFromEvent={(e) => e.fileList}
        rules={
          editingVacancy
            ? []
            : [{ required: true, message: "Upload a picture!" }]
        }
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

      {/* Work Time */}
      <Form.Item
        name="workTime"
        label="Working hours (For example: Пн - Сб 09:00 - 18:00)"
        rules={[{ required: true, message: "Working hours required.!" }]}
      >
        <Input placeholder="Пн - Сб 09:00 - 18:00" />
      </Form.Item>

      {/* Price */}
      <Form.Item
        name="price"
        label="Price"
        rules={[{ required: true, message: "Price is required.!" }]}
      >
        <InputNumber
          min={0}
          style={{ width: "100%" }}
          placeholder="For example: 2 000 000"
        />
      </Form.Item>

      {/* Multilang Tabs */}
      <Tabs activeKey={activeTab} onChange={(key) => setActiveTab(key)}>
        {["uz", "ru", "en"].map((lang) => (
          <TabPane tab={lang.toUpperCase()} key={lang} forceRender>
            <Form.Item
              style={{ marginBottom: 20 }}
              name={["title", lang]}
              label={`Title (${lang.toUpperCase()})`}
              rules={[{ required: true, message: `Title (${lang}) required!` }]}
            >
              <Input placeholder={`Title in ${lang.toUpperCase()}`} />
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
