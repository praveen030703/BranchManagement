import React from "react";

const Input = ({
  id,
  label,
  type = "text",
  required = false,
  value,
  onChange,
}) => (
  <div className="col-md-4 form-floating mb-3">
    <input
      type={type}
      className="form-control"
      id={id}
      placeholder={label}
      required={required}
      value={value ?? ""}
      onChange={onChange}
      name={id}
    />
    <label htmlFor={id}>{label}</label>
  </div>
);

export default Input;
