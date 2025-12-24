import React, { useState } from "react";
import { Input } from "antd";
import "./index.style.scss";

const CustomInput = ({
  label,
  value,
  onChange,
  type = "text",
  disabled = false,
  error = false,
}) => {
  const [focused, setFocused] = useState(false);

  return (
    <div
      className={`form_group floating_label_wrapper custom_input_wrapper ${
        error ? "error" : ""
      }`}
    >
      <label
        className={`floating_label ${
          value || focused ? "active" : ""
        }`}
      >
        {label}
      </label>

      <Input
        className="custom_input"
        type={type}
        value={value}
        disabled={disabled}
        onChange={(e) => onChange(e.target.value)}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
      />
    </div>
  );
};

export default CustomInput;
