import React from "react";
import "./index.style.scss";

const ShopRules = ({ rules }) => {
  if (!rules || rules.trim() === "") {
    return (
      <div className="shop_rules">
        <div className="rules_header">
          <h3>Пожалуйста ознакомтесь с правилами нашего магазина!</h3>
        </div>
        <div className="texts">
          <p>
            Добро пожаловать в наш магазин! Мы рады предложить вам широкий выбор
            товаров и удобные условия для покупок. Пожалуйста, ознакомьтесь с
            нашими правилами заказа, чтобы ваш опыт был максимально приятным и
            безопасным.
          </p>
          <ul>
            <li>
              <span className="rule_number">1.</span>
              <span className="rule_text">
                Оформление заказа: Выберите товары, добавьте их в корзину и
                перейдите к оформлению. Укажите точный адрес доставки и
                предпочтительный способ оплаты.
              </span>
            </li>
            <li>
              <span className="rule_number">2.</span>
              <span className="rule_text">
                Оплата: Мы принимаем различные способы оплаты, включая
                банковские карты, электронные кошельки и онлайн-переводы.
                Убедитесь, что платеж прошел успешно.
              </span>
            </li>
            <li>
              <span className="rule_number">3.</span>
              <span className="rule_text">
                Доставка: Мы осуществляем быструю доставку по всей стране. Сроки
                и стоимость доставки зависят от вашего местоположения и
                выбранного способа доставки.
              </span>
            </li>
            <li>
              <span className="rule_number">4.</span>
              <span className="rule_text">
                Возврат и обмен: Если товар не соответствует вашим ожиданиям, вы
                можете вернуть или обменять его в течение 14 дней с момента
                получения, при условии сохранения товарного вида и упаковки.
              </span>
            </li>
            <li>
              <span className="rule_number">5.</span>
              <span className="rule_text">
                Поддержка клиентов: Наша служба поддержки всегда готова помочь
                вам с любыми вопросами. Свяжитесь с нами по телефону,
                электронной почте или через онлайн-чат.
              </span>
            </li>
          </ul>
          <p>
            Приятных покупок! Мы ценим ваш выбор и стремимся сделать ваш шопинг
            незабываемым.
          </p>
        </div>
      </div>
    );
  }

  const formatRules = (rulesText) => {
    const lines = rulesText.split("\n").filter((line) => line.trim() !== "");
    const formattedRules = lines.map((line, index) => {
      const trimmedLine = line.trim();

      if (/^\d+\./.test(trimmedLine)) {
        return {
          number: trimmedLine.match(/^\d+/)[0],
          text: trimmedLine.replace(/^\d+\.\s*/, ""),
        };
      } else {
        return {
          number: (index + 1).toString(),
          text: trimmedLine,
        };
      }
    });

    return formattedRules;
  };

  const formattedRules = formatRules(rules);

  return (
    <div className="shop_rules">
      <div className="rules_header">
        <h3>Правила магазина</h3>
        <p className="rules_subtitle">
          Пожалуйста ознакомтесь с правилами нашего магазина!
        </p>
      </div>

      <div className="texts">
        {formattedRules.length > 0 ? (
          <ul className="rules_list">
            {formattedRules.map((rule, index) => (
              <li key={index} className="rule_item">
                <span className="rule_number">{rule.number}.</span>
                <span className="rule_text">{rule.text}</span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="no_rules_text">Правила пока не добавлены.</p>
        )}
      </div>

      <div className="rules_footer">
        <p>
          Соблюдение этих правил обеспечивает комфортные условия для всех
          покупателей.
        </p>
        <p>Благодарим за понимание!</p>
      </div>
    </div>
  );
};

export default ShopRules;
