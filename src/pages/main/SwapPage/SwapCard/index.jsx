import React from "react";
import { Link } from "react-router-dom";
import verifiedIcon from "../../../../assets/verified.svg";
import moneyBag from "../../../../assets/money-bag.svg";

const SwapCard = ({ id, name, avatar, money, description }) => {
  return (
    <Link to={`/main/swap/${id}`} className="card">
      <div className="top">
        <img src={avatar} alt="Swap avatar" className="avatar" />

        <div className="seller_wrap">
          <span className="seller">
            {name}
            <img src={verifiedIcon} alt="verified icon" />
          </span>

          {money && (
            <div className="depozit">
              <img src={moneyBag} alt="money bag" />
              <p>Депозит:</p>
              <span>{money}</span>
            </div>
          )}
        </div>
      </div>
    </Link>
  );
};

export default SwapCard;
