import React, { useState, useEffect } from "react";
import "./index.style.scss";
import { Card, message, Modal } from "antd";
import { useNavigate } from "react-router-dom";
import jwtAxios from "@/auth/jwt-api";

import profileAvatar from "@/assets/profile-avatar.png";
import caretLeft from "@/assets/caret-left.svg";
import cameraIcon from "@/assets/camera-icon.svg";
import lockIcon from "@/assets/lock-icon.svg";
import eyeIcon from "@/assets/eye-icon.svg";
import eyeOffIcon from "@/assets/eye-off-icon.svg";
import smileIcon from "@/assets/smile-icon.svg";

const ProfileEdit = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    username: "",
    old_password: "",
    new_password: "",
    new_password_repeat: "",
  });

  const [avatarPreview, setAvatarPreview] = useState(profileAvatar);
  const [showOldPassword, setShowOldPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  // Fetch profile to fill form
  const fetchProfile = async () => {
    try {
      const res = await jwtAxios.post("/users/me");
      if (res.data?.status) {
        const user = res.data.user;
        setFormData((prev) => ({ ...prev, username: user.username }));
        setAvatarPreview(user.photo || profileAvatar);
      }
    } catch (err) {
      console.error("Profile fetch error:", err);
    }
  };

  useEffect(() => {
    fetchProfile();
  }, []);

  const handleAvatarChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setAvatarPreview(reader.result);
      reader.readAsDataURL(file);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const payload = {
        photo: avatarPreview,
        username: formData.username,
        old_password: formData.old_password,
        new_password: formData.new_password,
        new_password_repeat: formData.new_password_repeat,
      };
      const res = await jwtAxios.post("/users/set/profile", payload);
      if (res.data?.status) {
        message.success("Профиль обновлен успешно!");
        navigate(-1);
      }
    } catch (err) {
      console.error("Profile update error:", err);
      message.error("Ошибка при обновлении профиля");
    }
  };

  return (
    <section className="profile_edit">
      <Card className="content_card">
        <div className="prev_page">
          <button className="back_btn" onClick={() => navigate(-1)}>
            <img src={caretLeft} alt="Back" />
            Назад
          </button>
          <h1>Редактировать профиль</h1>
        </div>

        <form onSubmit={handleSubmit}>
          {/* Avatar */}
          <div className="avatar_section">
            <div className="avatar_wrapper">
              <img src={avatarPreview} alt="Avatar" className="avatar" />
              <label htmlFor="avatar-upload" className="camera_btn">
                <img src={cameraIcon} alt="Upload" />
              </label>
              <input
                id="avatar-upload"
                type="file"
                accept="image/*"
                onChange={handleAvatarChange}
                style={{ display: "none" }}
              />
            </div>
          </div>

          {/* Username */}
          <div className="input_group">
            <label htmlFor="username">
              <img src={smileIcon} alt="Username" />
            </label>
            <input
              id="username"
              type="text"
              name="username"
              value={formData.username}
              onChange={handleInputChange}
              placeholder="Имя пользователя"
            />
          </div>

          {/* Passwords */}
          {["old_password", "new_password", "new_password_repeat"].map((field, i) => {
            const placeholders = ["Старый пароль", "Новый пароль", "Повторите новый пароль"];
            const showStates = [showOldPassword, showNewPassword, showConfirmPassword];
            const setShowStates = [setShowOldPassword, setShowNewPassword, setShowConfirmPassword];
            return (
              <div className="input_group password_group" key={i}>
                <label htmlFor={field}>
                  <img src={lockIcon} alt="Lock" />
                </label>
                <div className="password_wrapper">
                  <input
                    id={field}
                    type={showStates[i] ? "text" : "password"}
                    name={field}
                    value={formData[field]}
                    onChange={handleInputChange}
                    placeholder={placeholders[i]}
                  />
                  <button
                    type="button"
                    className="eye_btn"
                    onClick={() => setShowStates[i](!showStates[i])}
                  >
                    <img src={showStates[i] ? eyeIcon : eyeOffIcon} alt="Toggle" />
                  </button>
                </div>
              </div>
            );
          })}

          <button type="submit" className="submit_btn">
            Сохранить изменения
          </button>
        </form>
      </Card>
    </section>
  );
};

export default ProfileEdit;