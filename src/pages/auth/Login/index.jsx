import React, { useState } from "react";
import "./index.style.scss";
import { Button, Checkbox, Form, Input } from "antd";
import { useAuthDatas } from "../../../auth/JWTAuthProvider";
import { ENV } from "../../../shared/env";
import { Link, useNavigate } from "react-router-dom";
import logo from "../../../assets/logo.svg";
import telegram from "../../../assets/telegram.svg";
import user from "../../../assets/user.svg";
import lock from "../../../assets/lock.svg";
import { message } from "antd";

export default function Login() {
  const { login } = useAuthDatas(); 
  const navigate = useNavigate(); 
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (values) => {
    setLoading(true);
    try {
      await login({ login: values.login, password: values.password });
      message.success("Успешный вход!");
      navigate("/main/news", { replace: true });
    } catch (err) {
      const errorMsg = err.response?.data?.message || err.message || "Ошибка входа!";
      message.error(errorMsg);
      console.error("Login error:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="register_container">
      <div className="register_card">
        <img src={logo} alt="Logo" width={86} height={86} className="register-logo" />
        <h2>Вход в аккаунт</h2>
        <Form
          onFinish={handleSubmit}
          initialValues={
            ENV === "development"
              ? { rememberMe: true, login: "John51", password: "John512312" }
              : { rememberMe: true }
          }
        >
          <Form.Item
            name="login"
            rules={[{ required: true, message: "Ошибка: Требуется ввод логина!" }]}
          >
            <div style={{ position: "relative" }}>
              <img src={user} alt="User icon" className="form_icon" />
              <Input type="text" placeholder="Логин" />
            </div>
          </Form.Item>

          <Form.Item
            name="password"
            rules={[{ required: true, message: "Ошибка: Требуется ввод пароля!" }]}
          >
            <div style={{ position: "relative" }}>
              <img src={lock} alt="Lock icon" className="form_icon" />
              <Input.Password placeholder="Пароль" />
            </div>
          </Form.Item>

          <Form.Item name="rememberMe" valuePropName="checked">
            <Checkbox className="checkbox">Запомнить пароль</Checkbox>
          </Form.Item>

          <Form.Item>
            <Button style={{ width: "100%" }} htmlType="submit" type="primary" loading={loading}>
              Войти
            </Button>
          </Form.Item>

          <p className="no-account">
            Нет аккаунта? <Link to="/auth/register">Зарегистрироваться</Link>
          </p>

          <div className="line_wrap">
            <div className="line"></div>
            <span>или</span>
            <div className="line"></div>
          </div>

          <a href="https://t.me/roulette_bot" target="_blank" rel="noreferrer" className="tg_link">
            <img src={telegram} alt="Telegram" />
            Войти через Телеграм
          </a>
        </Form>
      </div>
    </div>
  );
}