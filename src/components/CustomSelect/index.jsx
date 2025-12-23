import React from "react";
import { Select } from "antd";
import caretdown from "@/assets/caret-down.svg";
import "./index.style.scss";

const CustomSelect = ({
  label,
  value,
  options,
  onChange,
  onFocus,
  onBlur,
  focused,
}) => {
  return (
    <div className="form_group floating_label_wrapper custom_select_wrapper">
      <label
        className={`floating_label ${
          value || focused ? "active" : ""
        }`}
      >
        {label}
      </label>

      <Select
        className="custom_select"
        value={value || undefined}
        onChange={onChange}
        onFocus={onFocus}
        onBlur={onBlur}
        options={options}
        suffixIcon={
          <span className="select_arrow">
            <img src={caretdown} alt="Arrow down" />
          </span>
        }
      />
    </div>
  );
};

export default CustomSelect;
