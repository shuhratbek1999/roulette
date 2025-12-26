import React, { useState } from "react";
import "./index.style.scss";
import { Card } from "antd";
import { Link } from "react-router-dom";

import profileAvatar from "@/assets/profile-avatar.png";
import usersAvatar from "@/assets/market_avatar.png";
import referalImg from "@/assets/referal-img.png";
import locationIcon from "@/assets/location-icon.svg";
import copyIcon from "@/assets/copy-icon.svg";
import clockIcon from "@/assets/clock.svg";
import successIcon from "@/assets/success-icon.svg";
import CopyModal from "../../../components/CopyModal";

const ProfilePage = () => {
  const [showCopyModal, setShowCopyModal] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(profile.referralLink);
      setShowCopyModal(true);

      setTimeout(() => {
        setShowCopyModal(false);
      }, 2000);
    } catch (err) {
      console.error("Copy error:", err);
    }
  };

  const [profile] = useState({
    name: "CRZ MNK",
    username: "@crazymonkey",
    location: "Тверь",
    referralLink: "link.com/useref link",
    invitedFriends: 6,
    earned: 250,
  });

  const invitedUsers = [
    { name: "DOGtg", username: "@dogtguser", reward: null },
    { name: "DOGtg", username: "@dogtguser", reward: 50 },
    { name: "DOGtg", username: "@dogtguser", reward: 50 },
    { name: "DOGtg", username: "@dogtguser", reward: 50 },
  ];

  return (
    <section className="profile">
      {/* Profile info */}
      <Card className="content_card">
        <h1 className="profile_title">Мой профиль</h1>
        <div className="profile_info">
          <img src={profileAvatar} alt="User profile avatar" className="avatar" />
          <div className="profile_info-wrap">
            <div className="info">
              <div className="name">
                <h3>{profile.name}</h3>
                <span>{profile.username}</span>
              </div>
              <Link to="/main/profile/edit">Редактировать</Link>
            </div>
            <button className="location">
              <img src={locationIcon} alt="Location icon" />
              {profile.location}
            </button>
          </div>
        </div>
      </Card>

      {/* Referral system */}
      <Card className="content_card">
        <div className="referal">
          <div className="info">
            <h1>Реферальная система</h1>
            <p>
              Отправляйте реферальную ссылку друзьям и получайте 50 ₽ в BTC за
              каждого друга, который зарегестрируется и примет участие в любой
              бесплатной рулетке.
            </p>
          </div>
          <img src={referalImg} alt="Referral illustration" />
        </div>

        <div className="referal_bottom">
          <div className="referal_link">
            <p>Ваша реферальная ссылка</p>
            <div className="link_wrap">
              <span>{profile.referralLink}</span>
              <button className="copy_btn" onClick={handleCopy}>
                <img src={copyIcon} alt="Copy icon" />
              </button>
            </div>
          </div>

          <div className="boxs">
            <div className="box">
              <b>{profile.invitedFriends} друзей</b>
              <span>Приглашено</span>
            </div>
            <div className="box">
              <b>{profile.earned} ₽</b>
              <span>Заработано</span>
            </div>
          </div>
        </div>
      </Card>

      {/* Invited users */}
      <Card className="content_card">
        <div className="profile_users">
          <h1>Приглашенные пользователи</h1>
          <div className="items">
            {invitedUsers.map((user, index) => (
              <React.Fragment key={index}>
                <div className="item">
                  <div className="info">
                    <img
                      src={usersAvatar}
                      alt={`Avatar of ${user.name}`}
                      className="avatar"
                    />
                    <div className="name">
                      <b>{user.name}</b>
                      <span>{user.username}</span>
                    </div>
                  </div>
                  {user.reward ? (
                    <h4>+{user.reward} ₽</h4>
                  ) : (
                    <img src={clockIcon} alt="Clock icon" />
                  )}
                </div>
                {index < invitedUsers.length - 1 && (
                  <div className="line"></div>
                )}
              </React.Fragment>
            ))}
          </div>
        </div>
      </Card>

      {showCopyModal && (
        <CopyModal />
      )}
    </section>
  );
};

export default ProfilePage;
