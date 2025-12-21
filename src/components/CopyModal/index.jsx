import React from "react";
import successIcon from "@/assets/success-icon.svg";
import "./index.style.scss";

export default function CopyModal() {
  return (
    <div className="copy_modal">
      <div className="copy_modal-content">
        <img src={successIcon} alt="Confirm icon" />
        Ссылка скопирована
      </div>
    </div>
  );
}
