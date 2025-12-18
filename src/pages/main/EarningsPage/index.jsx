import React from "react";
import "./index.style.scss";

import earningBanner from "../../../assets/earning-banner.png";
import earningBanner2 from "../../../assets/earning-banner2.png";
import { Link } from "react-router-dom";
import earningData from "../../../data/earningData";

const EarningsPage = () => {
  return (
    <section className="earning">
      <div className="content_wrap">
        {earningData.map((card) => (
          <div key={card.id} className="content_card">
            <h2>{card.title}</h2>
            <Link to={`/main/earnings/${card.id}`}>
              <img className="banner" src={card.img} alt={card.title} />
            </Link>
            <p>{card.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default EarningsPage;
