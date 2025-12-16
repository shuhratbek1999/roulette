import React from "react";
import { Link } from "react-router-dom";
import verifiedIcon from "../../../../assets/verified.svg";

const DesignerCard = ({ id, name, avatar, categories }) => {
  return (
    <Link to={`/main/designers/${id}`} className="card">
      <div className="top">
        <img src={avatar} alt="market avatar" className="avatar" />
        <span className="seller">
          {name}
          <img src={verifiedIcon} alt="verified icon" />
        </span>
      </div>

      <div className="card_category">
        {categories.map((item, index) => (
          <span key={index}>{item}</span>
        ))}
      </div>
    </Link>
  );
};

export default DesignerCard;
