import React, { useState } from "react";
import "./index.style.scss";
import { Card } from "antd";
import { useNavigate } from "react-router-dom";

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
    displayName: "CRZ MNK",
    oldPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  const [avatarPreview, setAvatarPreview] = useState(profileAvatar);
  const [showOldPassword, setShowOldPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handleAvatarChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setAvatarPreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission
    console.log("Form submitted:", formData);
  };

  return (
    <section className="profile_edit">
      <Card className="content_card">
        <div className="top">
          <button className="back_btn" onClick={() => navigate(-1)}>
            <img src={caretLeft} alt="Back" />
            Назад
          </button>
          <h1>Редактировать профиль</h1>
        </div>

        <form onSubmit={handleSubmit}>
          {/* Avatar Upload */}
          <div className="avatar_section">
            <div className="avatar_wrapper">
              <img src={avatarPreview} alt="Profile avatar" className="avatar" />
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
            <span className="username">crazymonkey</span>
          </div>

          {/* Display Name Input */}
          <div className="input_group">
            <label htmlFor="displayName">
              <img src={smileIcon} alt="Name" />
            </label>
            <input
              id="displayName"
              type="text"
              name="displayName"
              value={formData.displayName}
              onChange={handleInputChange}
              placeholder="Отображаемое имя"
            />
          </div>

          {/* Old Password Input */}
          <div className="input_group password_group">
            <label htmlFor="oldPassword">
              <img src={lockIcon} alt="Lock" />
            </label>
            <div className="password_wrapper">
              <input
                id="oldPassword"
                type={showOldPassword ? "text" : "password"}
                name="oldPassword"
                value={formData.oldPassword}
                onChange={handleInputChange}
                placeholder="Старый пароль"
              />
              <button
                type="button"
                className="eye_btn"
                onClick={() => setShowOldPassword(!showOldPassword)}
              >
                <img src={showOldPassword ? eyeIcon : eyeOffIcon} alt="Toggle" />
              </button>
            </div>
          </div>

          {/* New Password Input */}
          <div className="input_group password_group">
            <label htmlFor="newPassword">
              <img src={lockIcon} alt="Lock" />
            </label>
            <div className="password_wrapper">
              <input
                id="newPassword"
                type={showNewPassword ? "text" : "password"}
                name="newPassword"
                value={formData.newPassword}
                onChange={handleInputChange}
                placeholder="Новый пароль"
              />
              <button
                type="button"
                className="eye_btn"
                onClick={() => setShowNewPassword(!showNewPassword)}
              >
                <img src={showNewPassword ? eyeIcon : eyeOffIcon} alt="Toggle" />
              </button>
            </div>
          </div>

          {/* Confirm Password Input */}
          <div className="input_group password_group">
            <label htmlFor="confirmPassword">
              <img src={lockIcon} alt="Lock" />
            </label>
            <div className="password_wrapper">
              <input
                id="confirmPassword"
                type={showConfirmPassword ? "text" : "password"}
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleInputChange}
                placeholder="Повторите новый пароль"
              />
              <button
                type="button"
                className="eye_btn"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              >
                <img src={showConfirmPassword ? eyeIcon : eyeOffIcon} alt="Toggle" />
              </button>
            </div>
          </div>

          {/* Submit Button */}
          <button type="submit" className="submit_btn">
            Сохранить изменения
          </button>
        </form>
      </Card>
    </section>
  );
};

export default ProfileEdit;









// import React, { useState } from "react";
// import "./index.style.scss";
// import { Card } from "antd";
// import { Link } from "react-router-dom";

// const ProfileEdit = () => {
//   return (
//     <section className="profile">
//       {/* Profile Edit form */}
//       <Card className="content_card">
//         <div className="top">
//           <button onClick={() => navigate(-1)}>
//             <img src={caretLeft} alt="caret Down" />
//             Назад
//           </button>
//           <h1>Редактировать прфиль</h1>
//         </div>
//       </Card>
//     </section>
//   );
// };

// export default ProfileEdit;
