import React, { useState, useEffect, useCallback } from "react";
import { Card, message } from "antd";
import { useNavigate } from "react-router-dom";
import jwtAxios from "@/auth/jwt-api";
import { getImageUrl, handleImageError } from "@/services/helper/imageHelper";
import "./index.style.scss";

// import profileAvatar from "@/assets/profile-avatar.png";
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

  const [avatarPreview, setAvatarPreview] = useState(null);
  const [avatarUuid, setAvatarUuid] = useState(null);
  const [passwordVisibility, setPasswordVisibility] = useState({
    old: false,
    new: false,
    confirm: false,
  });
  const [uploading, setUploading] = useState(false);

  // Fetch profile data
  const fetchProfile = useCallback(async () => {
    try {
      const res = await jwtAxios.post("/users/me");
      if (res.data?.status) {
        const user = res.data.user;
        setFormData((prev) => ({ ...prev, username: user.username }));
        
        if (user.photo) {
          setAvatarUuid(user.photo);
          setAvatarPreview(getImageUrl(user.photo, null));
        }
      }
    } catch (err) {
      console.error("Profile fetch error:", err);
      const errorMsg = err.response?.data?.message || "Ошибка при загрузке профиля";
      message.error(errorMsg);
    }
  }, []);

  useEffect(() => {
    fetchProfile();
  }, [fetchProfile]);

  // Handle avatar file upload
  const handleAvatarChange = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    
    // Show preview immediately
    const reader = new FileReader();
    reader.onloadend = () => setAvatarPreview(reader.result);
    reader.readAsDataURL(file);

    try {
      const formData = new FormData();
      formData.append("file", file);

      const uploadRes = await jwtAxios.post("/files/upload", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      if (uploadRes.data?.status && uploadRes.data?.uuid) {
        setAvatarUuid(uploadRes.data.uuid);
        message.success("Фото загружено успешно");
      } else {
        throw new Error(uploadRes.data?.message || "Ошибка при загрузке файла");
      }
    } catch (err) {
      console.error("File upload error:", err);
      const errorMsg = err.response?.data?.message || err.message || "Ошибка при загрузке файла";
      message.error(errorMsg);
      setAvatarPreview(profileAvatar);
    } finally {
      setUploading(false);
    }
  };

  // Handle input changes
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // Toggle password visibility
  const togglePasswordVisibility = (field) => {
    setPasswordVisibility((prev) => ({ ...prev, [field]: !prev[field] }));
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    try {
      const payload = {
        photo: avatarUuid,
        username: formData.username,
        old_password: formData.old_password,
        new_password: formData.new_password,
        new_password_repeat: formData.new_password_repeat,
      };
      
      const res = await jwtAxios.post("/users/set/profile", payload);
      
      if (res.data?.status) {
        const successMsg = res.data?.message || "Профиль обновлен успешно!";
        message.success(successMsg);
        navigate(-1);
      } else {
        throw new Error(res.data?.message || "Ошибка при обновлении профиля");
      }
    } catch (err) {
      console.error("Profile update error:", err);
      const errorMsg = err.response?.data?.message || err.message || "Ошибка при обновлении профиля";
      message.error(errorMsg);
    }
  };

  // Password fields configuration
  const passwordFields = [
    { 
      name: "old_password", 
      placeholder: "Старый пароль", 
      visible: passwordVisibility.old,
      toggleKey: "old"
    },
    { 
      name: "new_password", 
      placeholder: "Новый пароль", 
      visible: passwordVisibility.new,
      toggleKey: "new"
    },
    { 
      name: "new_password_repeat", 
      placeholder: "Повторите новый пароль", 
      visible: passwordVisibility.confirm,
      toggleKey: "confirm"
    },
  ];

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
              <img 
                src={avatarPreview} 
                alt="Avatar" 
                className="avatar"
                onError={(e) => handleImageError(e, profileAvatar)}
              />
              <label htmlFor="avatar-upload" className="camera_btn">
                <img src={cameraIcon} alt="Upload" />
              </label>
              <input
                id="avatar-upload"
                type="file"
                accept="image/*"
                onChange={handleAvatarChange}
                disabled={uploading}
                style={{ display: "none" }}
              />
            </div>
            {uploading && <p className="upload_status">Загрузка...</p>}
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

          {/* Password fields */}
          {passwordFields.map((field) => (
            <div className="input_group password_group" key={field.name}>
              <label htmlFor={field.name}>
                <img src={lockIcon} alt="Lock" />
              </label>
              <div className="password_wrapper">
                <input
                  id={field.name}
                  type={field.visible ? "text" : "password"}
                  name={field.name}
                  value={formData[field.name]}
                  onChange={handleInputChange}
                  placeholder={field.placeholder}
                />
                <button
                  type="button"
                  className="eye_btn"
                  onClick={() => togglePasswordVisibility(field.toggleKey)}
                >
                  <img src={field.visible ? eyeIcon : eyeOffIcon} alt="Toggle" />
                </button>
              </div>
            </div>
          ))}

          <button type="submit" className="submit_btn" disabled={uploading}>
            Сохранить изменения
          </button>
        </form>
      </Card>
    </section>
  );
};

export default ProfileEdit;