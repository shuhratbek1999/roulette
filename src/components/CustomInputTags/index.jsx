import React, { useState } from "react";
import "./index.style.scss";
import AddIcon from "@/assets/add.svg";

const CustomInputTags = ({ label, value = [], onChange }) => {
  const [inputValue, setInputValue] = useState("");
  const [focused, setFocused] = useState(false);

  const addTag = () => {
    if (!inputValue.trim()) return;
    if (value.includes(inputValue.trim())) return;

    onChange([...value, inputValue.trim()]);
    setInputValue("");
  };

  const removeTag = (tag) => {
    onChange(value.filter((v) => v !== tag));
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      addTag();
    }
  };

  return (
    <div className="form_group custom_tags_input">
      <label className={`floating_label ${value.length || focused ? "active" : ""}`}>
        {label}
      </label>

      <div className="tags_input_wrapper">
        {value.map((tag, idx) => (
          <div key={idx} className="tag">
            {tag}
            <span className="remove" onClick={() => removeTag(tag)}>✕</span>
          </div>
        ))}

        <input
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={handleKeyDown}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          id="tagInp"
        />
        <label htmlFor="tagInp" className="add_btn">
          <img src={AddIcon} alt="add" />
        </label>
      </div>
    </div>
  );
};

export default CustomInputTags;
