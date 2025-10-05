import { useState } from "react";
import { Form, Input, Button, Select, Card, message } from "antd";
import { useNavigate, useParams } from "react-router-dom";
import { usePost } from "../../../hooks";

const UserFormPage = () => {
  const { id } = useParams();
  const [form] = Form.useForm();
  const navigate = useNavigate();
  const [isEdit] = useState(Boolean(id));
  const { mutate, isPending } = usePost();

  const handleFinish = async (values) => {
    try {
      mutate(
        {
          url: isEdit ? `/users/update/${id}` : "/users/create",
          method: isEdit ? "PUT" : "POST",
          data: values,
        },
        {
          onSuccess: (data) => {
            console.log(data, "success");
            isEdit
              ? message.success("User updated successfully")
              : message.success("User created successfully");
            navigate("/main/users");
          },
          onError: (error) => {
            console.log(error, "error");

            message.error(
              error.response?.data?.message || "Something went wrong"
            );
          },
        }
      );
      // await createUser(values);
      // message.success("User created successfully");
      // navigate("/main/users");
    } catch (error) {
      console.error(error);
      message.error(error.response?.data?.message || "Something went wrong");
    }
  };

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

        <Form.Item
          label="Password"
          name="password"
          rules={[{ required: true, message: "Please enter password" }]}
        >
          <Input.Password placeholder="Enter password" />
        </Form.Item>

        <Form.Item
          label="Role"
          name="role"
          rules={[{ required: true, message: "Please select role" }]}
        >
          <Select
            placeholder="Select role"
            options={[
              { value: "superadmin", label: "Super Admin" },
              { value: "admin", label: "Admin" },
              { value: "user", label: "User" },
            ]}
          />
        </Form.Item>

        <Button
          type="primary"
          htmlType="submit"
          // onClick={form.handleSubmit((values) => handleFinish(values))}
        >
          {isEdit ? "Update" : "Add"}
        </Button>
        <Button
          style={{ marginLeft: 8 }}
          onClick={() => navigate("/main/users")}
        >
          Cancel
        </Button>
      </Form>
    </Card>
  );
};

export default UserFormPage;
