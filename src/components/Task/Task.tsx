import { useEffect, useState } from "react";
import styles from "./Task.module.css";
import classTask from "../../Classes/Task";
import TaskForm from "../CreateTaskForm/TaskForm";

export default function Task(props: taskProps) {
  const showDate = `${props.task.date.getHours()} : ${props.task.date.getMinutes()}`;

  const [checked, setChecked] = useState(props.task.finished);
  const [modal, setModal] = useState(false);

  useEffect(() => {
    props.task.finished = checked;
  })

  return (
    <div
    onClick={() => {setModal(true)}}
      className={styles.container}
      style={{ backgroundColor: props.task.color }}
    >
      <h3 className={styles.taskName}>{props.task.name}</h3>
      <p className={styles.date}>{showDate}</p>
      <p className={styles.description}>{props.task.description}</p>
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
      {modal && <TaskForm closeModal={setModal}/>}
    </div>
  );
}

interface taskProps {
  task: classTask;
}
