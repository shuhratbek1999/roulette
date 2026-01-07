import React, { useState } from "react";
import "./index.style.scss";
import { Button, Form, Input } from "antd";
import { useAuthDatas } from "../../../auth/JWTAuthProvider";
import { ENV } from "../../../shared/env";
import { Link } from "react-router-dom";
import logo from "../../../assets/logo.svg";
import telegram from "../../../assets/telegram.svg";
import user from "../../../assets/user.svg";
import lock from "../../../assets/lock.svg";
import emoji from "../../../assets/emoji.svg";
import { message } from "antd";
import { useNavigate } from "react-router-dom";

export default function Register() {
  const { signUpUser } = useAuthDatas();
  const [loading, setLoading] = useState(false);
  const [form] = Form.useForm();
  const navigate = useNavigate();

  const handleSubmit = async (values) => {
    setLoading(true);
    try {
      await signUpUser(values);
      message.success("Регистрация успешна!");
      navigate("/main/profile", { replace: true });
    } catch (err) {
      const errorMsg = err.response?.data?.message || err.message || "Ошибка регистрации!";
      message.error(errorMsg);
      console.error("Registration error:", err);
    } finally {
      setLoading(false);
    }
  };


  return (
    <div className="register_container">
      <div className="register_card">
        <img src={logo} alt="Logo" width={86} height={86} className="register-logo" />
        <h2>Создание аккаунта</h2>
        <Form
          form={form}
          onFinish={handleSubmit}
          initialValues={
            ENV === "development"
              ? {
                  login: "TestUser123",
                  username: "Test User",
                  password: "Test123456",
                  password_repeat: "Test123456",
                }
              : {}
          }
        >
          <Form.Item
            name="login"
            rules={[
              {
                required: true,
                message: "Ошибка: Требуется ввод логина!",
              },
              {
                min: 3,
                message: "Логин должен содержать минимум 3 символа",
              },
              {
                pattern: /^[a-zA-Z0-9_]+$/,
                message: "Логин может содержать только латинские буквы, цифры и _",
              },
            ]}
          >
            <div style={{ position: "relative" }}>
              <img src={user} alt="User icon" className="form_icon" />
              <Input type="text" placeholder="Логин" />
            </div>
          </Form.Item>

          <Form.Item
            name="username"
            rules={[
              {
                required: true,
                message: "Ошибка: Требуется отображаемое имя!",
              },
              {
                min: 2,
                message: "Имя должно содержать минимум 2 символа",
              },
            ]}
          >
            <div style={{ position: "relative" }}>
              <img src={emoji} alt="Name icon" className="form_icon" />
              <Input type="text" placeholder="Отображаемое имя" />
            </div>
          </Form.Item>

          <Form.Item
            name="password"
            rules={[
              {
                required: true,
                message: "Ошибка: Требуется ввод пароля!",
              },
              {
                min: 6,
                message: "Пароль должен содержать минимум 6 символов",
              },
            ]}
          >
            <div style={{ position: "relative" }}>
              <img src={lock} alt="Lock icon" className="form_icon" />
              <Input.Password placeholder="Пароль" />
            </div>
          </Form.Item>

          <Form.Item
            name="password_repeat"
            dependencies={["password"]}
            rules={[
              {
                required: true,
                message: "Ошибка: повторите пароль еще раз!",
              },
              ({ getFieldValue }) => ({
                validator(_, value) {
                  if (!value || getFieldValue("password") === value) {
                    return Promise.resolve();
                  }
                  return Promise.reject(
                    new Error("Пароли не совпадают!")
                  );
                },
              }),
            ]}
          >
            <div style={{ position: "relative" }}>
              <img src={lock} alt="Lock icon" className="form_icon" />
              <Input.Password placeholder="Подтвердите пароль" />
            </div>
          </Form.Item>

          <Form.Item>
            <Button
              style={{ width: "100%" }}
              htmlType="submit"
              type="primary"
              loading={loading}
            >
              Зарегистрироваться
            </Button>
          </Form.Item>

          <p className="no-account">
            Уже есть аккаунт?{" "}
            <Link to="/auth/login">Войти</Link>
          </p>

          <div className="line_wrap">
            <div className="line"></div>
            <span>или</span>
            <div className="line"></div>
          </div>

          <a href="https://t.me/roulette_bot" target="_blank" rel="noreferrer" className="tg_link">
            <img src={telegram} alt="Telegram" />
            Зарегистрироваться через Телеграм
          </a>
        </Form>
      </div>
    </div>
  );
}