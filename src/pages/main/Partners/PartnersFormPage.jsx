import { useEffect, useState } from "react";
import { Form, Input, Button, Upload, message, Card } from "antd";
import { PlusOutlined } from "@ant-design/icons";
import { useNavigate, useParams } from "react-router-dom";
import { useGet, usePost } from "../../../hooks";
import { useQueryClient } from "@tanstack/react-query";
import { API_URL } from "../../../shared/env";

const PartnersFormPage = () => {
  const { id } = useParams();
  const [form] = Form.useForm();
  const [fileList, setFileList] = useState([]);
  const navigate = useNavigate();
  const mutation = usePost();
  const isEdit = Boolean(id);
  const queryClient = useQueryClient();

  const { data, isLoading } = useGet({
    url: `/partners/${id}`,
    name: "partners",
    queryOptions: {
      enabled: isEdit,
    },
  });

  // Old img upload
  useEffect(() => {
    if (data?.result) {
      form.setFieldsValue({
        title: data.result.title,
      });

      if (data.result.logo) {
        setFileList([
          {
            uid: "-1",
            name: "logo",
            status: "done",
            url: `${import.meta.env.VITE_API_URL}${data.result.logo}`,
          },
        ]);
      }
    }
  }, [data, form]);

  // Handle form submit
  const handleSubmit = async (values) => {
    const formData = new FormData();

    Object.entries(values).forEach(([key, value]) => {
      if (key !== "logo") formData.append(key, value);
    });

    // Handle file upload
    if (fileList.length > 0) {
      if (fileList[0].originFileObj) {
        formData.append("logo", fileList[0].originFileObj);
      } else if (fileList[0].url) {
        const oldPath = fileList[0].url.replace(import.meta.env.VITE_API_URL, "");
        formData.append("logo", oldPath);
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
        url: isEdit ? `/partners/${id}` : "/partners/",
        data: formData,
        method: isEdit ? "PATCH" : "POST",
        config,
      },
      {
        onSuccess: () => {
          message.success(isEdit ? "Partner updated!" : "Partner created!");
          queryClient.invalidateQueries(["partners"]);
          navigate("/main/partners");
        },
        onError: (err) => {
          console.error("Server error:", err.response?.data || err);
          message.error(err.response?.data?.message || "Xatolik yuz berdi!");
        },
      }
    );
  };

  return (
    <Card title={isEdit ? "Edit Partners" : "Create Partners"}>
      <Form
        form={form}
        layout="vertical"
        onFinish={handleSubmit}
        style={{ maxWidth: 600 }}
      >
        <Form.Item
          name="title"
          label="Logo title"
          rules={[{ required: true, message: "Title is required!" }]}
        >
          <Input />
        </Form.Item>

        <Form.Item
          label="Partners logo"
          required
          tooltip="Logo fayli majburiy (jpg, png, svg va h.k.)"
          name="logo"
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
            onClick={() => navigate("/main/partners")}
          >
            Cancel
          </Button>
        </Form.Item>
      </Form>
    </Card>
  );
};

export default PartnersFormPage;