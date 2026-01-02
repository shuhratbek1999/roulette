import React from 'react'
import "./index.style.scss"
import CityModal from '../../../components/CityModal'
import caretRight from '@/assets/caret-right.svg'
import homeCardImg1 from '@/assets/home__card-img1.png'
import homeCardImg2 from '@/assets/home__card-img2.png'
import homeCardImg3 from '@/assets/home__card-img3.png'
import homeCardImg4 from '@/assets/home__card-img4.png'
import homeCardImg5 from '@/assets/home__card-img5.png'
import homeCardImg6 from '@/assets/home__card-img6.png'
import homeCardImg7 from '@/assets/home__card-img7.png'
import homeCardImg8 from '@/assets/home__card-img8.png'
import { Link } from 'react-router-dom'

export default function HomePage() {
  const [isModalOpen, setIsModalOpen] = React.useState(false);
  const [selectedCity, setSelectedCity] = React.useState("Тверь");

  const handleCitySelect = (city) => {
    setSelectedCity(city);
    setIsModalOpen(false);
  };

  return (
    <>
      <section className='home_page'>
        <div className="home_wrap">
          <button onClick={() => setIsModalOpen(true)} className="location_btn">
            <div className="info">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path fillRule="evenodd" clipRule="evenodd" d="M16 11C16 13.2091 14.2091 15 12 15C9.79086 15 8 13.2091 8 11C8 8.79086 9.79086 7 12 7C14.2091 7 16 8.79086 16 11ZM14.5 11C14.5 12.3807 13.3807 13.5 12 13.5C10.6193 13.5 9.5 12.3807 9.5 11C9.5 9.61929 10.6193 8.5 12 8.5C13.3807 8.5 14.5 9.61929 14.5 11Z" fill="#F9F6FBA3" />
                <path fillRule="evenodd" clipRule="evenodd" d="M10.5284 21.3518C6.34219 19.2505 3.4491 15.4645 3 11C3 6.02944 7.02944 2 12 2C16.9706 2 21 6.02944 21 11C20.5544 15.4294 17.3295 19.1909 13.4481 21.3019C12.5415 21.7951 11.4508 21.8149 10.5284 21.3518ZM12.7314 19.9842C12.2545 20.2437 11.6828 20.253 11.2013 20.0113C7.43094 18.1186 4.91589 14.7761 4.50036 10.9256C4.54029 6.81772 7.8827 3.5 12 3.5C16.1172 3.5 19.4595 6.8175 19.4996 10.9252C19.0887 14.6886 16.2957 18.0456 12.7314 19.9842Z" fill="#F9F6FBA3" />
              </svg>
              <div className="info_name">
                <span>Ваш город</span>
                <h4>{selectedCity}</h4>
              </div>
            </div>
            <img src={caretRight} alt="caretRight" />
          </button>
          <div className="cards_wrap">
            <div className="cards">
              <Link to={"/main/news"} className="card mini">
                <h4>Новости</h4>
                <img src={homeCardImg1} alt="homeCardImg1" width={64} height={90} />
              </Link>
              <Link to={"/main/swap"} className="card">
                <h4>Обменники</h4>
                <img src={homeCardImg2} alt="homeCardImg2" width={94} height={132} />
              </Link>
              <Link to={"/main/earnings"} className="card mini">
                <h4>Заработок</h4>
                <img src={homeCardImg3} alt="homeCardImg3" width={64} height={90} />
              </Link>
              <Link to={"/main/finance"} className="card">
                <h4>Финансы</h4>
                <img src={homeCardImg7} alt="homeCardImg7" width={94} height={132} />
              </Link>
            </div>
            <div className="cards">
              <Link to={"/main/market"} className="card">
                <h4>Барахолка</h4>
                <img src={homeCardImg4} alt="homeCardImg4" width={94} height={132} />
              </Link>
              <Link to={"/main/designers"} className="card mini">
                <h4>Дизайнеры</h4>
                <img src={homeCardImg5} alt="homeCardImg5" width={64} height={90} />
              </Link>
              <Link to={"/main/users"} className="card">
                <h4>Пользователи</h4>
                <img src={homeCardImg6} alt="homeCardImg6" width={94} height={132} />
              </Link>
              <Link to={""} className="card mini">
                <h4>Мои заказы</h4>
                <img src={homeCardImg8} alt="homeCardImg8" width={64} height={90} />
              </Link>
            </div>
            
          </div>
        </div>
      </section>

      <CityModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSelectCity={handleCitySelect}
        currentCity={selectedCity}
      />
    </>
  )
}
