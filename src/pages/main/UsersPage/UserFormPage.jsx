import { useEffect } from "react";
import { Form, Input, Button, Select, Card, message, Spin } from "antd";
import { useNavigate, useParams } from "react-router-dom";
import { useGet, usePost } from "../../../hooks";
import { useQueryClient } from "@tanstack/react-query";

const UserFormPage = () => {
  const { id } = useParams();
  const [form] = Form.useForm();
  const navigate = useNavigate();
  const isEdit = Boolean(id);

  const { mutate, isPending } = usePost();
  const { data, isLoading } = useGet({
    url: `/users/get/${id}`,
    name: "user",
    queryOptions: {
      enabled: isEdit,
    },
  });

  const queryClient = useQueryClient();

  // Add form write data when editing
  useEffect(() => {
    if (data?.result) {
      form.setFieldsValue({
        name: data.result.name,
        login: data.result.login,
        role: data.result.role,
        status: data.result.status,
      });
    }
  }, [data, form]);


  const handleFinish = (values) => {
    const payload = { ...values };
    if (isEdit) {
      payload.id = id;

      if (values.old_password && values.new_password) {
        payload.password = {
          old_password: values.old_password,
          new_password: values.new_password,
        };
      }

      delete payload.old_password;
      delete payload.new_password;
    }

    mutate(
      {
        url: isEdit ? "/users/update" : "/users/create",
        method: isEdit ? "PATCH" : "POST",
        data: payload,
      },
      {
        onSuccess: () => {
          message.success(
            isEdit ? "User updated successfully" : "User created successfully"
          );
          queryClient.invalidateQueries(["users"]);
          navigate("/main/users");
        },
        onError: (error) => {
          message.error(
            error.response?.data?.message || "Something went wrong"
          );
        },
      }
    );
  };

  if (isEdit && isLoading) return <Spin size="large" />;

  return (
    <Card title={isEdit ? "Edit User" : "Add User"} variant="none">
      <Form form={form} layout="vertical" onFinish={handleFinish}>
        <Form.Item
          label="Name"
          name="name"
          rules={[{ required: true, message: "Please enter name" }]}
        >
          <Input placeholder="Enter user name" />
        </Form.Item>

        <Form.Item
          label="Login"
          name="login"
          rules={[{ required: true, message: "Please enter login" }]}
        >
          <Input placeholder="Enter login" />
        </Form.Item>

        {isEdit && (
          <>
            <Form.Item
              label="Current Password"
              name="old_password"
              rules={[
                { min: 6, message: "Password must be at least 6 characters" },
              ]}
            >
              <Input.Password placeholder="Enter current password" />
            </Form.Item>

            <Form.Item
              label="New Password"
              name="new_password"
              rules={[
                {
                  min: 6,
                  message: "New password must be at least 6 characters",
                },
              ]}
            >
              <Input.Password placeholder="Enter new password (optional)" />
            </Form.Item>
          </>
        )}

        {!isEdit && (
          <Form.Item
            label="Password"
            name="password"
            rules={[{ required: true, message: "Please enter password" }]}
          >
            <Input.Password placeholder="Enter password" />
          </Form.Item>
        )}

        <Form.Item
          label="Role"
          name="role"
          rules={[{ required: true, message: "Please select role" }]}
        >
          <Select
            placeholder="Select role"
            options={[
              { value: "superadmin", label: "Super Admin" },
              { value: "sales_manager", label: "Sales Manager" },
              { value: "service_manager", label: "Service Manager" },
            ]}
          />
        </Form.Item>

        <Form.Item
          label="Status"
          name="status"
          rules={[{ required: true, message: "Please select status" }]}
        >
          <Select
            placeholder="Select status"
            options={[
              { value: "available", label: "Available" },
              { value: "unavailable", label: "Unavailable" },
            ]}
          />
        </Form.Item>

        <Button type="primary" htmlType="submit" loading={isPending}>
          {isEdit ? "Update" : "Create"}
        </Button>
        <Button onClick={() => navigate("/main/users")}>Cancel</Button>
      </Form>
    </Card>
  );
};

export default UserFormPage;
