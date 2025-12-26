import React from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { Card } from "antd";
import swapData from "../../../data/swapData";
import "./index.style.scss";
import caretLeft from "../../../assets/caret-left.svg";
import caretRight from "../../../assets/caret-right.svg";
import verifiedIcon from "../../../assets/verified.svg";
import moneyBag from "../../../assets/money-bag.svg";

const SwapDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const item = swapData.find((el) => el.id === Number(id));

  if (!item) {
    return <h2>Товар не найден</h2>;
  }

  return (
    <section className="swap_detail">
      <div className="content_wrap">
        <Card className="content_card">
          {/* TOP SECTION */}
          <div className="prev_page">
            <button onClick={() => navigate(-1)}>
              <img src={caretLeft} alt="caret Down" />
              Назад
            </button>
            <h1>{item.name}</h1>
          </div>

          {/* CARD INFO */}
          <div className="card_info">
            <div className="info_top">
              <img
                src={item.avatar}
                alt="market"
                width={56}
                height={56}
                style={{ borderRadius: "100px" }}
                className="avatar"
              />
              <div className="name_wrap">
                <h4>
                  {item.name}
                  <img src={verifiedIcon} alt="verified icon" />
                </h4>

                {item.money && (
                  <div className="depozit">
                    <img src={moneyBag} alt="money bag" />
                    <p>Депозит:</p>
                    <span>{item.money}</span>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* DETAIL TABS */}
          <div className="detail_tabs">
            <Link to={""}>
              <h4>
                <div className="icon">
                  <svg
                    width="18"
                    height="17"
                    viewBox="0 0 18 17"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      fill-rule="evenodd"
                      clip-rule="evenodd"
                      d="M7.0251 7.87354C7.70309 8.1615 8.17857 8.83349 8.17857 9.61654V9.73684C8.17857 10.0696 8.09782 10.3836 7.95484 10.6601C8.43806 11.0278 8.75 11.6091 8.75 12.2632C8.75 13.2895 7.98191 14.1365 6.98918 14.2607C6.88327 14.5464 6.60827 14.75 6.28571 14.75C6.05681 14.75 5.85185 14.6475 5.71429 14.4858C5.57672 14.6475 5.37176 14.75 5.14286 14.75C4.82622 14.75 4.55542 14.5538 4.4454 14.2763H4C3.58579 14.2763 3.25 13.9405 3.25 13.5263C3.25 13.2874 3.3617 13.0746 3.53571 12.9373V9.06274C3.3617 8.92539 3.25 8.71258 3.25 8.47368C3.25 8.05947 3.58579 7.72368 4 7.72368H4.4454C4.55542 7.44621 4.82622 7.25 5.14286 7.25C5.37176 7.25 5.57672 7.35255 5.71429 7.51421C5.85185 7.35255 6.05681 7.25 6.28571 7.25C6.65683 7.25 6.96498 7.51954 7.0251 7.87354ZM5.03571 9.22368V10.25H6.16541C6.44882 10.25 6.67857 10.0203 6.67857 9.73684V9.61654C6.67857 9.39957 6.50268 9.22368 6.28571 9.22368H5.03571ZM5.03571 11.75H6.73684C7.02025 11.75 7.25 11.9797 7.25 12.2632C7.25 12.5466 7.02025 12.7763 6.73684 12.7763H5.03571V11.75Z"
                      fill="#F9F6FB"
                    />
                    <path
                      fill-rule="evenodd"
                      clip-rule="evenodd"
                      d="M11.9171 11.9999C11.9308 12 11.9445 12 11.9583 12C15.295 12 18 9.31371 18 6C18 2.68629 15.295 0 11.9583 0C8.96461 0 6.47948 2.16229 6.00009 5C2.68639 5 0 7.68629 0 11C0 14.3137 2.68629 17 6 17C8.97304 17 11.441 14.8376 11.9171 11.9999ZM11.9795 10.5C14.4723 10.4886 16.4896 8.47827 16.4896 6C16.4896 3.51472 14.4608 1.5 11.9583 1.5C9.73449 1.5 7.88484 3.09086 7.50036 5.18912C9.93215 5.81518 11.7672 7.92749 11.9795 10.5ZM6 15.5C8.48528 15.5 10.5 13.4853 10.5 11C10.5 8.51472 8.48528 6.5 6 6.5C3.51472 6.5 1.5 8.51472 1.5 11C1.5 13.4853 3.51472 15.5 6 15.5Z"
                      fill="#F9F6FB"
                    />
                  </svg>
                </div>
                Перейти в обменник
              </h4>
              <img src={caretRight} alt="caret right" />
            </Link>
          </div>

          {/* DESCRIPTION */}
          <div className="description">
            {item.description.map((desc, index) => (
              <p key={index}>{desc}</p>
            ))}
          </div>
        </Card>
      </div>
    </section>
  );
};

export default SwapDetailPage;
