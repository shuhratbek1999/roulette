import React, { useState, useEffect, useCallback } from "react";
import { Card } from "antd";
import { Link } from "react-router-dom";
import jwtAxios from "@/auth/jwt-api";
import { getImageUrl, handleImageError } from "@/services/helper/imageHelper";
import "./index.style.scss";

import usersAvatar from "@/assets/market_avatar.png";
import referalImg from "@/assets/referal-img.png";
import locationIcon from "@/assets/location-icon.svg";
import copyIcon from "@/assets/copy-icon.svg";
import clockIcon from "@/assets/clock.svg";
import CopyModal from "../../../components/CopyModal";

const ProfilePage = () => {
  const [profile, setProfile] = useState(null);
  const [transactions, setTransactions] = useState([]);
  const [showCopyModal, setShowCopyModal] = useState(false);
  const [selectedCity, setSelectedCity] = useState(null);

  // Mock invited users data - should come from API in production
  const invitedUsers = [
    { name: "DOGtg", username: "@dogtguser", reward: null },
    { name: "DOGtg", username: "@dogtguser", reward: 50 },
    { name: "DOGtg", username: "@dogtguser", reward: 50 },
    { name: "DOGtg", username: "@dogtguser", reward: 50 },
  ];

  // Fetch user profile
  const fetchProfile = useCallback(async () => {
    try {
      const res = await jwtAxios.post("/users/me");
      if (res.data?.status) {
        setProfile(res.data.user);
      }
    } catch (err) {
      console.error("Profile fetch error:", err);
    }
  }, []);

  // Fetch transactions
  const fetchTransactions = useCallback(async () => {
    try {
      const res = await jwtAxios.get("/users/transactions/list", {
        params: { page_size: 50, prev_id: 0 },
      });
      if (res.data?.status) {
        setTransactions(res.data.transactions);
      }
    } catch (err) {
      console.error("Transactions fetch error:", err);
    }
  }, []);

  // Copy referral link to clipboard
  const handleCopy = async () => {
    if (!profile?.referralLink) return;
    
    try {
      await navigator.clipboard.writeText(profile.referralLink);
      setShowCopyModal(true);
      setTimeout(() => setShowCopyModal(false), 2000);
    } catch (err) {
      console.error("Copy error:", err);
    }
  };

  // Load saved city from localStorage
  useEffect(() => {
    const savedCity = localStorage.getItem("selectedCity");
    if (savedCity) {
      setSelectedCity(JSON.parse(savedCity));
    }
  }, []);

  // Fetch data on mount
  useEffect(() => {
    fetchProfile();
    fetchTransactions();
  }, [fetchProfile, fetchTransactions]);

  if (!profile) {
    return (
      <section className="profile">
        <p>Loading...</p>
      </section>
    );
  }

  return (
    <section className="profile">
      {/* Profile info */}
      <Card className="content_card">
        <h1 className="profile_title">Мой профиль</h1>
        <div className="profile_info">
          <img
            src={getImageUrl(profile.photo, null)}
            alt="User profile avatar"
            className="avatar"
            onError={(e) => handleImageError(e, null)}
          />
          <div className="profile_info-wrap">
            <div className="info">
              <div className="name">
                <h3>{profile.username}</h3>
                <span>{`@${profile.login}`}</span>
              </div>
              <Link to="/main/profile/edit">Редактировать</Link>
            </div>
            <button className="location">
              <img src={locationIcon} alt="Location icon" />
              {selectedCity?.name || "Не указано"}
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
              <span>{profile.referralLink || "Нет ссылки"}</span>
              <button className="copy_btn" onClick={handleCopy}>
                <img src={copyIcon} alt="Copy icon" />
              </button>
            </div>
          </div>

          <div className="boxs">
            <div className="box">
              <b>6 друзей</b>
              <span>Приглашено</span>
            </div>
            <div className="box">
              <b>250 ₽</b>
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
                {index < invitedUsers.length - 1 && <div className="line" />}
              </React.Fragment>
            ))}
          </div>
        </div>
      </Card>

      {showCopyModal && <CopyModal />}
    </section>
  );
};

export default ProfilePage;