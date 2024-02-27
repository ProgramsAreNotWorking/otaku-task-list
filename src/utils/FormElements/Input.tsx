import React from "react";

export default function Input(props: inputProps) {
  return (
    <div>
      <div>
        <label htmlFor={props.id}>{props.label}</label>
        {props.onError}
      </div>
      <input
        type={props.type}
        name={props.id}
        id={props.id}
        placeholder={props.placeholder}
        onChange={props.onChange}
        onBlur={props.onBlur}
        value={props.value}
      />
    </div>
  );
}

interface inputProps {
  id: string;
  label: string;
  placeholder?: string;
  onError: JSX.Element;
  type: React.HTMLInputTypeAttribute;
  onChange: React.ChangeEventHandler<HTMLInputElement>;
  onBlur: React.FocusEventHandler<HTMLInputElement>;
  value: string | number | undefined | readonly string[];
}