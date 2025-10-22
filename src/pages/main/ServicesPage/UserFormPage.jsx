import { useEffect, useState } from "react";
import { Form, Input, Button, Upload, message, Card } from "antd";
import { PlusOutlined } from "@ant-design/icons";
import { useNavigate, useParams } from "react-router-dom";
import { useGet, usePost } from "../../../hooks";
import { useQueryClient } from "@tanstack/react-query";
import { API_URL } from "../../../shared/env";

const ServicesFormPage = () => {
  const { id } = useParams();
  const [form] = Form.useForm();
  const [fileList, setFileList] = useState([]);
  const navigate = useNavigate();
  const mutation = usePost();
  const isEdit = Boolean(id);
  const queryClient = useQueryClient();

  const { data, isLoading } = useGet({
    url: `/services/get/${id}`,
    name: "services",
    queryOptions: {
      enabled: isEdit,
    },
  });

  // Old img upload
  useEffect(() => {
    if (data?.result) {
      form.setFieldsValue({
        name_uz: data.result.name_uz,
        name_ru: data.result.name_ru,
        name_en: data.result.name_en,
        alt: data.result.alt,
      });

      if (data.result.icon) {
        setFileList([
          {
            uid: "-1",
            name: "icon",
            status: "done",
            url: `${import.meta.env.VITE_API_URL}${data.result.icon}`,
          },
        ]);
      }
    }
  }, [data, form]);

  // Handle form submit
  const handleSubmit = async (values) => {
    const formData = new FormData();

    Object.entries(values).forEach(([key, value]) => {
      if (key !== "icon") formData.append(key, value);
    });

    // Handle file upload
    if (fileList.length > 0) {
      if (fileList[0].originFileObj) {
        formData.append("icon", fileList[0].originFileObj);
      } else if (fileList[0].url) {
        const oldPath = fileList[0].url.replace(import.meta.env.VITE_API_URL, "");
        formData.append("icon", oldPath);
      }
    }

    if (isEdit) formData.append("id", id);

    const config = {
      headers: {
        "Accept-Language": "ru",
        "Content-Type": "multipart/form-data",
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
      baseURL: API_URL,
    };

    mutation.mutate(
      {
        url: isEdit ? "/services/update" : "/services/create",
        data: formData,
        method: isEdit ? "patch" : "post",
        config,
      },
      {
        onSuccess: () => {
          message.success(isEdit ? "Service updated!" : "Service created!");
          queryClient.invalidateQueries(["services"]);
          navigate("/main/services");
        },
        onError: (err) => {
          console.error("Server error:", err.response?.data || err);
          message.error(err.response?.data?.message || "Xatolik yuz berdi!");
        },
      }
    );
  };

  return (
    <Card title={isEdit ? "Edit Service" : "Create Service"}>
      <Form
        form={form}
        layout="vertical"
        onFinish={handleSubmit}
        style={{ maxWidth: 600 }}
      >
        <Form.Item
          name="name_uz"
          label="Service's name in Uzbek"
          rules={[{ required: true, message: "Name (Uzbek) is required!" }]}
        >
          <Input />
        </Form.Item>

        <Form.Item
          name="name_ru"
          label="Service's name in Russian"
          rules={[{ required: true, message: "Name (Russian) is required!" }]}
        >
          <Input />
        </Form.Item>

        <Form.Item
          name="name_en"
          label="Service's name in English"
          rules={[{ required: true, message: "Name (English) is required!" }]}
        >
          <Input />
        </Form.Item>

        <Form.Item
          name="alt"
          label="Alt text for icon"
          rules={[{ required: true, message: "Alt text is required!" }]}
        >
          <Input />
        </Form.Item>

        <Form.Item
          label="Service's icon"
          required
          tooltip="Icon fayli majburiy (jpg, png, svg va h.k.)"
          name="icon"
        >
          <Upload
            listType="picture-card"
            fileList={fileList}
            beforeUpload={() => false}
            onChange={({ fileList: newFileList }) => setFileList(newFileList)}
            onRemove={() => setFileList([])}
          >
            {fileList.length < 1 && (
              <div>
                <PlusOutlined />
                <div style={{ marginTop: 8 }}>Upload</div>
              </div>
            )}
          </Upload>
        </Form.Item>

        <Form.Item>
          <Button type="primary" htmlType="submit" loading={mutation.isPending}>
            {isEdit ? "Update" : "Create"}
          </Button>

          <Button
            style={{ marginLeft: 8 }}
            onClick={() => navigate("/main/services")}
          >
            Cancel
          </Button>
        </Form.Item>
      </Form>
    </Card>
  );
};

export default ServicesFormPage;