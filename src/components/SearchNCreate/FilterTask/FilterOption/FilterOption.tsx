import React from "react";
import styles from "./filterOption.module.css";

export default function FilterOption(props: filterOptionProps) {
  return (
    <button className={styles.option}
      name={props.name}
      type={props.type}
      onClick={props.onClick}
    >{props.children}</button>
  );
}

interface filterOptionProps {
  name: string;
  type: "button" | "submit" | "reset" | undefined;
  children: string;
  onClick(): any;
}
FilterOption.defaultProps={
    name:"",
    type:"button",
    children:"",
    onclick:()=>{}
}