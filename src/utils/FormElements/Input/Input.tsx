import React from "react";
import styles from "./Input.module.css"

export default function Input(props: inputProps) {
  return (
    <div className={props.className + " " + styles.container}>
      <div className={styles.label_container}>
        <label className={styles.label} htmlFor={props.id}>{props.label}</label>
        {props.onError}
      </div>
      <input
      className={styles.input}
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
  className:string
  id: string;
  label: string;
  placeholder?: string;
  onError: JSX.Element;
  type: React.HTMLInputTypeAttribute;
  onChange: React.ChangeEventHandler<HTMLInputElement>;
  onBlur: React.FocusEventHandler<HTMLInputElement>;
  value: string | number | undefined | readonly string[];
}

Input.defaultProps = {
  className:""
}