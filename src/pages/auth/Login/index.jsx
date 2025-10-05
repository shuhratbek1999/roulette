//This is a login page

import React from "react";
import logo from "../../../assets/logo.svg";
import styles from "./index.module.scss";
import { Button, Checkbox, Form, Input } from "antd";
import { useAuthActions } from "../../../auth/JWTAuthProvider";
import { ENV } from "../../../shared/env";

export default function Login() {
  const { signInUser } = useAuthActions();

  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <img src={logo} alt="" />

        <Form
          onFinish={signInUser}
          initialValues={
            ENV === "development"
              ? {
                  rememberMe: true,
                  login: "John51", // 🔑 yangi API uchun login
                  password: "John512312",
                }
              : {
                  rememberMe: true,
                }
          }
        >
          <Form.Item
            name="login"
            rules={[
              {
                required: true,
                message: "Foydalanuvchi loginini kiritish majburiy!",
              },
            ]}
          >
            <Input type="text" placeholder={"User name"} />
          </Form.Item>

          <Form.Item
            name="password"
            rules={[
              () => ({
                validator(_, value) {
                  if (!value) {
                    return Promise.reject(
                      new Error("Parolni kiritish majburiy!")
                    );
                  }
                  return Promise.resolve();
                },
              }),
            ]}
          >
            <Input.Password placeholder={"Parol:"} />
          </Form.Item>

          <Form.Item name="rememberMe" valuePropName="checked">
            <Checkbox>Eslab qolish</Checkbox>
          </Form.Item>
          <Form.Item>
            <Button style={{ width: "100%" }} htmlType="submit" type="primary">
              Kirish
            </Button>
          </Form.Item>
        </Form>
      </div>
    </div>
  );
}
