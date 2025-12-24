//This is a login page

import React from "react";
import "./index.style.scss";
import { Button, Checkbox, Form, Input } from "antd";
import { useAuthActions } from "../../../auth/JWTAuthProvider";
import { ENV } from "../../../shared/env";
import { Link } from "react-router-dom";
import logo from "../../../assets/logo.svg";
import telegram from "../../../assets/telegram.svg";
import user from "../../../assets/user.svg";
import lock from "../../../assets/lock.svg";

export default function Login() {
  const { signInUser } = useAuthActions();
  
  return (
    <div className="register_container">
      <div className="register_card">
        <img src={logo} alt="Logo" width={86} height={86} className="register-logo" />
        <h2>Вход в аккаунт</h2>
        <Form
          onFinish={signInUser}
          initialValues={
            ENV === "development"
              ? {
                  rememberMe: true,
                  login: "John51", 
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
                message: "Ошибка: Требуется ввод логина!",
              },
            ]}
          > 
            <img src={user} alt="User icon" className="form_icon" />
            <Input type="text" placeholder={"Логин"} />
          </Form.Item>

          <Form.Item
            name="password"
            rules={[
              () => ({
                validator(_, value) {
                  if (!value) {
                    return Promise.reject(
                      new Error("Ошибка: Требуется ввод пароля!")
                    );
                  }
                  return Promise.resolve();
                },
              }),
            ]}
          >
            <img src={lock} alt="Lock icon" className="form_icon" />
            <Input.Password placeholder={"Пароль"} />
          </Form.Item>

          <Form.Item name="rememberMe" valuePropName="checked">
            <Checkbox className="checkbox">Запомнить пароль</Checkbox>
          </Form.Item>

          <Form.Item>
            <Button style={{ width: "100%" }} htmlType="submit" type="primary">
              Войти
            </Button>
          </Form.Item>
          <p className="no-account">
            Нет аккаунта?
            <Link to="/auth/register">Зарегистрироваться</Link>
          </p>
          <div className="line_wrap">
            <div className="line"></div>
            <span>или</span>
            <div className="line"></div>
          </div>
          <a href="https://t.me/roulette_bot" target="_blank" className="tg_link">
            <img src={telegram} alt="Telegram" />
            Войти через Телеграм
          </a>
        </Form>
      </div>
    </div>
  );
}
