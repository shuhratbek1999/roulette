import React from "react";
import "./index.style.scss";
import { Link } from "react-router-dom";
import { Card } from "antd";
import avatarImg from "../../../assets/market_avatar.png";
import message from "../../../assets/message.svg";
import like from "../../../assets/like.svg";

const UsersPage = () => {
  const users = [
    { id: 1, name: "DOGtg", username: "@dogtguser", messages: 4548, likes: 1648 },
    { id: 2, name: "DOGtg", username: "@dogtguser", messages: 4548, likes: 1648 },
    { id: 3, name: "DOGtg", username: "@dogtguser", messages: 4548, likes: 1648 },
    { id: 4, name: "DOGtg", username: "@dogtguser", messages: 4548, likes: 1648 },
    { id: 5, name: "DOGtg", username: "@dogtguser", messages: 4548, likes: 1648 },
  ];

  const specialClasses = ["one", "two", "three"];

  return (
    <section className="users">
      <Card className="content_card">
        <h1>Пользователи</h1>
        <div className="cards">
          {users.map((user, index) => {
            const cardClass = index < 3 ? specialClasses[index] : "";
            return (
              <Link to={''} className={`card ${cardClass}`} key={user.id}>
                <div className="info">
                  <div className="avatar">
                    <img src={avatarImg} alt="Avatar" />
                    <span>{user.id}</span>
                  </div>
                  <div className="name">
                    <h4>{user.name}</h4>
                    <span>{user.username}</span>
                  </div>
                </div>

                <div className="boxs">
                  <div className="box">
                    <img src={message} alt="Message"/>
                    {user.messages.toLocaleString()}
                  </div>
                  <div className="box">
                    <img src={like} alt="Like"/>
                    {user.likes.toLocaleString()}
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </Card>
    </section>
  );
};

export default UsersPage;
