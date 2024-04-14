import React, { useEffect, useRef, useState } from "react";
import styles from "./TextArea.module.css"

export default function TextArea(props: textAreaProps) {
  return (
    <div className={props.className}>
      <div className={styles.label_container}>
        <label className={styles.label} htmlFor={props.id}>{props.label}</label>
        {props.onError}
      </div>
      <textarea
      className={styles.textarea}
        name={props.id}
        id={props.id}
        placeholder="Task Name"
        onChange={props.onChange}
        onBlur={props.onBlur}
        value={props.value}
        rows={8}
        cols={101}
      ></textarea>
    </div>
  );
}

interface textAreaProps {
  id: string;
  label: string;
  placeholder: string;
  onError: JSX.Element;
  onChange: React.ChangeEventHandler<HTMLTextAreaElement>;
  onBlur: React.ChangeEventHandler<HTMLTextAreaElement>;
  value: string | number | undefined | readonly string[];
  className:string
}

TextArea.defaultProps = {
  className:""
}