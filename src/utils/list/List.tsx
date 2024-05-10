import React, { ReactNode } from "react";
import styles from "./list.module.css";
export default function List(props: listProps) {
  if (Array.isArray(props.children))
    return (
      <div className={styles.container}>
        {props.children.map((element) => element)}
      </div>
    );

  return <div className={styles.container}>{props.children}</div>;
}

interface listProps {
  children: JSX.Element[] | JSX.Element;
}
