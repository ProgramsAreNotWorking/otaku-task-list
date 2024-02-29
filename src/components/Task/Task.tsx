import { useState } from "react";
import styles from "./Task.module.css";
import { task } from "../../customTypes/task";

export default function Task(props: task) {
  const showDate = `${props.date.getHours()} : ${props.date.getMinutes()}`;

  const [checked, setChecked] = useState(props.finished);

  return (
    <div className={styles.container} style={{backgroundColor:props.color}}>
      <h3 className={styles.taskName}>{props.name}</h3>
      <p className={styles.date}>{showDate}</p>
      <p className={styles.description}>{props.description}</p>
      <div
        onClick={() => setChecked(!checked)}
        className={styles.checkboxContainer}
      >
        <div className={styles.checkbox}>
          {checked ? (
            <svg
            className={styles.check}
              viewBox="0 0 24 24"
              fill="none"
              width="2rem"
              xmlns="http://www.w3.org/2000/svg"
            >
              <g id="SVGRepo_bgCarrier" stroke-width="0"></g>
              <g
                id="SVGRepo_tracerCarrier"
                stroke-linecap="round"
                stroke-linejoin="round"
              ></g>
              <g id="SVGRepo_iconCarrier">
                {" "}
                <path
                  d="M4 12.6111L8.92308 17.5L20 6.5"
                  stroke="#000000"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                ></path>{" "}
              </g>
            </svg>
          ) : (
            <></>
          )}
        </div>
      </div>
    </div>
  );
}

// interface taskProps {
//   name: string;
//   date: Date;
//   description: string;
//   finished: boolean;
//   color?:colors
// }
// Task.defaultProps = {
//   color:"#38A3DF"
// }
