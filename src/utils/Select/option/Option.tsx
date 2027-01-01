import React from "react";
import styles from "./Option.module.css";

export default function Option(props: optionProps) {
  return (
    <button
      className={styles.option}
      name={props.name}
      type="button"
      onClick={props.onClick}
    >
      {props.children}
    </button>
  );
}

interface optionProps {
  name: string;
  children: string;
  onClick: React.MouseEventHandler<HTMLButtonElement> | undefined;
}
Option.defaultProps = {
  name: "",
  children: "",
};

