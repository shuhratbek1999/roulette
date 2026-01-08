import React, { useState, useEffect } from "react";
import { Card, message } from "antd";
import Transaction from "./Transaction";
import PageModal from "../../../components/PageModal";
import CustomInput from "../../../components/CustomInput";
import CustomSelect from "../../../components/CustomSelect";

import copyIcon from "../../../assets/copy-icon.svg";
import qrCode from "../../../assets/qr-code.svg";
import "./index.style.scss";
import jwtAxios from "../../../auth/jwt-api";

const DEPOSIT_TABS = [
  { key: "BTC", label: "BTC", address: "Z38fh28fhs&HDFDSFHg7e2fh898efhe7hf927ehfduwfhwdfwdf", qr: qrCode },
  { key: "LTC", label: "LTC", address: "LTC38fh28fhsHDFDSFHg7e2fh898efhe7hf927ehf", qr: qrCode },
];

const WITHDRAW_TABS = [
  { key: "BTC", label: "BTC" },
  { key: "RUBL", label: "Рубли" },
];

const WITHDRAW_OPTIONS = [
  { value: "BANK", label: "На банковскую карту" },
  { value: "SBP", label: "СБП" },
  { value: "TINKOFF", label: "Тинькофф" },
  { value: "QIWI", label: "QIWI" },
];

const FinancePage = () => {
  const [modalType, setModalType] = useState(null);
  const [activeDepositTab, setActiveDepositTab] = useState(DEPOSIT_TABS[0]);
  const [activeWithdrawTab, setActiveWithdrawTab] = useState(WITHDRAW_TABS[0]);

  const [walletAddress, setWalletAddress] = useState("");
  const [withdrawAmount, setWithdrawAmount] = useState("");
  const [withdrawMethod, setWithdrawMethod] = useState("");
  const [walletBank, setWalletBank] = useState("");
  const [walletPhone, setWalletPhone] = useState("");
  const [focusState, setFocusState] = useState({});
  const [errors, setErrors] = useState({ walletAddress: false, withdrawAmount: false, withdrawMethod: false });
  const [user, setUser] = useState(null);

  /* ------------- FOCUS HANDLERS ------------- */
  const handleFocus = (key) => setFocusState(prev => ({ ...prev, [key]: true }));
  const handleBlur = (key) => setFocusState(prev => ({ ...prev, [key]: false }));

  /* ------------- COPY WALLET ------------- */
  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(activeDepositTab.address);
      message.success("Адрес скопирован");
    } catch {
      message.error("Не удалось скопировать");
    }
  };

  /* ------------- SUBMIT WITHDRAW ------------- */
  const handleSubmitWithdraw = () => {
    const newErrors = {
      walletAddress: !walletAddress.trim(),
      withdrawAmount: !withdrawAmount.trim(),
      withdrawMethod: !withdrawMethod.trim(),
      walletBank: !walletBank.trim(),
      walletPhone: !walletPhone.trim(),
    };
    setErrors(newErrors);

    if (Object.values(newErrors).some(Boolean)) {
      message.error("Все поля обязательны для заполнения!");
      return;
    }

    message.success("Заявка на вывод отправлена!");
    setWalletAddress("");
    setWithdrawAmount("");
    setWithdrawMethod("");
    setWalletBank("");
    setWalletPhone("");
    setErrors({ walletAddress: false, withdrawAmount: false, withdrawMethod: false, walletBank: false, walletPhone: false });
    setModalType(null);
  };

  const fetchMe = async () => {
    try {
      const res = await jwtAxios.post("/users/me");

      if (res.data?.status) {
        setUser(res.data.user);
      }
    } catch (err) {
      console.error("User fetch error:", err);
    }
  };

  useEffect(() => {
    fetchMe();
  }, []);


  return (
    <>
      <section className="finance">
        <Card className="content_card">
          <h1>Мои финансы</h1>
          <div className="finance_wrap">
            <div className="total">
              <b>
                {user ? `${user.balance} BTC` : "— BTC"}
              </b>
              <span>
                {user ? `≈ ${user.balance_rub} ₽` : "— ₽"}
              </span>
            </div>

            <div className="tabs">
              <button onClick={() => setModalType("deposit")}>Пополнить</button>
              <button id="withdraw" onClick={() => setModalType("withdraw")}>Вывести</button>
            </div>
          </div>
        </Card>

        <Transaction />
      </section>

      {/* ---------------- DEPOSIT MODAL ---------------- */}
      <PageModal
        isOpen={modalType === "deposit"}
        onClose={() => setModalType(null)}
        onSubmit={() => setModalType(null)}
        title="Пополнение баланса"
        closeText="Закрыть"
      >
        <div className="deposite_modal">
          <div className="tabs">
            {DEPOSIT_TABS.map(tab => (
              <button
                key={tab.key}
                className={`tab ${activeDepositTab.key === tab.key ? "active" : ""}`}
                onClick={() => setActiveDepositTab(tab)}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="content">
            <div className="qr-code">
              <img src={activeDepositTab.qr} alt="QR code" />
            </div>
            <div className="wallet_wrap">
              <p>Адрес кошелька для пополнения</p>
              <div className="wallet_address">
                <span>{activeDepositTab.address}</span>
                <button className="copy_btn" onClick={handleCopy}>
                  <img src={copyIcon} alt="Copy icon" />
                </button>
              </div>
            </div>
            <p className="text">
              Переведите средства на указанный адрес. Баланс обновится после подтверждения сети.
            </p>
          </div>
        </div>
      </PageModal>

      {/* ---------------- WITHDRAW MODAL ---------------- */}
      <PageModal
        isOpen={modalType === "withdraw"}
        onClose={() => setModalType(null)}
        onSubmit={handleSubmitWithdraw}
        title="Вывод средств"
        submitText="Вывести"
      >
        <div className="withdraw_modal">
          <div className="tabs">
            {WITHDRAW_TABS.map(tab => (
              <button
                key={tab.key}
                className={`tab ${activeWithdrawTab.key === tab.key ? "active" : ""}`}
                onClick={() => setActiveWithdrawTab(tab)}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="content">
            <CustomSelect
              label="Способ вывода"
              value={withdrawMethod}
              focused={focusState.withdrawMethod}
              onChange={setWithdrawMethod}
              onFocus={() => handleFocus("withdrawMethod")}
              onBlur={() => handleBlur("withdrawMethod")}
              options={WITHDRAW_OPTIONS}
              error={errors.withdrawMethod}
            />
            <CustomInput
              label="Сумма вывода ₽"
              value={withdrawAmount}
              type="number"
              onChange={setWithdrawAmount}
              error={errors.withdrawAmount}
            />

            {activeWithdrawTab.key === "BTC" && (
              <CustomInput
                label="Банк"
                type="number"
                mask="9999 9999 9999 9999"
                value={walletAddress}
                onChange={setWalletAddress}
                error={errors.walletAddress}
              />
            )}

            {activeWithdrawTab.key === "RUBL" && (
              <>
                <CustomInput
                  label="Номер банковской карты"
                  value={walletBank}
                  onChange={setWalletBank}
                  error={errors.walletBank}
                />
                <CustomInput
                  label="Номер телефона привязанный к СБП"
                  value={walletPhone}
                  onChange={setWalletPhone}
                  error={errors.walletPhone}
                />
              </>
            )}

            <ul>
              <li>Минимальная сумма вывода: 5000 ₽</li>
              <li>Средства будут зачислены после 1-3 подтверждения сети</li>
            </ul>

            <div className="boxs">
              <div className="box"><span>Комиссия:</span><b>0.000045 BTC</b></div>
              <div className="box"><span>Сумма к выводу:</span><b>≈ 0 ₽</b></div>
              <div className="box"><span>Сумма к выводу в BTC:</span><b>0 BTC</b></div>
            </div>
          </div>

        </div>
      </PageModal>
    </>
  );
};

export default FinancePage;
