import React from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { Card } from "antd";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules"; // Changed line
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "./index.style.scss";
import caretRight from "../../../assets/caret-right.svg";
import caretLeft from "../../../assets/caret-left.svg";
import verifiedIcon from "../../../assets/verified.svg";
import designersData from "../../../data/designersData";

const DesignersDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const item = designersData.find((el) => el.id === Number(id));

  if (!item) {
    return <h2>Дизайнер не найден</h2>;
  }

  return (
    <section className="designers_detail">
      <div className="content_wrap">
        <Card className="content_card">
          <div className="prev_page">
            <button onClick={() => navigate(-1)}>
              <img src={caretLeft} alt="caret Down" />
              Назад
            </button>
            <h1>{item.name}</h1>
          </div>

          <div className="designers_info">
            <div className="designers_slide">
              <Swiper
                modules={[Navigation, Pagination]}
                navigation
                pagination={{ clickable: true }}
                spaceBetween={20}
                slidesPerView={1}
                loop={true}
              >
                {item.images.map((imgSrc, index) => (
                  <SwiperSlide key={index}>
                    <img src={imgSrc} alt={`${item.name}-${index}`} />
                  </SwiperSlide>
                ))}
              </Swiper>
            </div>

            <div className="info_wrap">
              <div className="card_info">
                <div className="info_top">
                  <img
                    src={item.avatar}
                    alt={item.name}
                    width={56}
                    height={56}
                    style={{ borderRadius: "100px" }}
                    className="avatar"
                  />
                  <h4>
                    {item.name}
                    {item.verified && (
                      <img src={verifiedIcon} alt="verified icon" />
                    )}
                  </h4>
                </div>

                <div className="category_list">
                  {item.categories.map((cat, index) => (
                    <span key={index}>{cat}</span>
                  ))}
                </div>
              </div>

              {/* DETAIL TABS */}
              <div className="detail_tabs" style={{ gridTemplateColumns: "1fr" }}>
                <Link to={""}>
                  <h4>
                    <div className="icon">
                      <svg
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          d="M9.00006 13.5C9.55235 13.5 10.0001 13.0523 10.0001 12.5C10.0001 11.9477 9.55235 11.5 9.00006 11.5C8.44778 11.5 8.00006 11.9477 8.00006 12.5C8.00006 13.0523 8.44778 13.5 9.00006 13.5Z"
                          fill="#9C66FF"
                        />
                        <path
                          d="M13.0001 13.5C13.5523 13.5 14.0001 13.0523 14.0001 12.5C14.0001 11.9477 13.5523 11.5 13.0001 11.5C12.4478 11.5 12.0001 11.9477 12.0001 12.5C12.0001 13.0523 12.4478 13.5 13.0001 13.5Z"
                          fill="#9C66FF"
                        />
                        <path
                          d="M18.0001 12.5C18.0001 13.0523 17.5523 13.5 17.0001 13.5C16.4478 13.5 16.0001 13.0523 16.0001 12.5C16.0001 11.9477 16.4478 11.5 17.0001 11.5C17.5523 11.5 18.0001 11.9477 18.0001 12.5Z"
                          fill="#9C66FF"
                        />
                        <path
                          fill-rule="evenodd"
                          clip-rule="evenodd"
                          d="M3.91096 11.6976L4.24782 15.0161C4.24558 15.0375 4.24135 15.0699 4.23344 15.1116C4.21378 15.2154 4.17171 15.3752 4.0821 15.5658C3.90722 15.9378 3.53448 16.4639 2.71282 16.9253C2.52067 17.0332 2.31811 17.2207 2.22865 17.5098C2.13933 17.7984 2.19981 18.0686 2.29729 18.2693C2.47496 18.6352 2.83586 18.9126 3.21333 19.1242C4.00696 19.5691 5.35467 19.9859 7.38513 20.2415L8.80694 20.5043L9.43546 20.724C15.4527 22.8275 21.75 18.3671 21.75 11.9965V11.6596C21.75 6.73812 17.7557 2.75 12.8305 2.75C7.90522 2.75 3.91096 6.73812 3.91096 11.6596V11.6976ZM5.74999 14.9615L5.41106 11.6226C5.43104 7.54823 8.74432 4.25 12.8305 4.25C16.929 4.25 20.25 7.56826 20.25 11.6596V11.9965C20.25 17.3315 14.975 21.0715 9.93045 19.308L9.19303 19.0502L7.61481 18.7585L7.59306 18.7558C5.72858 18.5227 4.6099 18.1623 4.02955 17.8604C4.76417 17.3245 5.19384 16.7266 5.43955 16.204C5.58969 15.8847 5.66722 15.602 5.70723 15.3908C5.72724 15.2852 5.73794 15.1971 5.74364 15.1306C5.74649 15.0974 5.7481 15.0694 5.74899 15.0473C5.74943 15.0363 5.7497 15.0267 5.74985 15.0186L5.75001 15.0076L5.75004 15.003L5.75004 15.0009L5.75004 14.9989L5.00004 15C5.74312 14.999 5.74998 14.9985 5.75004 14.9989L5.74999 14.9615Z"
                          fill="#9C66FF"
                        />
                      </svg>
                    </div>
                    Написать
                  </h4>
                  <img src={caretRight} alt="caret right" />
                </Link>
              </div>
            </div>
          </div>

          <div className="description">
            {item.description.map((text, index) => (
              <p key={index}>{text}</p>
            ))}
          </div>
        </Card>
      </div>
    </section>
  );
};

export default DesignersDetailPage;
