import { useEffect, useState } from "react";
import styles from "./Task.module.css";
import TaskForm from "../TaskForm/TaskForm";
import TaskType, { TASKSTATE } from "../../interfaces/task";
import modalService from "../../services/modal/modalService";
import { EditTaskFormModel } from "../TaskForm/EditTaskForm.model";
import Button from "../../utils/Button/Button";

export default function Task({ task }: taskProps) {
  const [checked, setChecked] = useState(task.state === TASKSTATE.FINISHED);

  useEffect(() => {
    task.state = checked ? TASKSTATE.FINISHED : TASKSTATE.TODO;
  });

  return (
    <div
      onClick={() => {
        modalService.open(
          <TaskForm task={task} taskFormModel={new EditTaskFormModel(task)}>
            <div>
              <Button type="submit">edit</Button>
              <Button type="reset">delete</Button>
            </div>
          </TaskForm>,
        );
      }}
      className={styles.container}
    >
      <h3 className={styles.taskName}>{task.name}</h3>
      <p className={styles.date}>{}</p>
      <p className={styles.description}>{task.description}</p>
      <div
        onClick={(event) => {
          event.stopPropagation();
          setChecked(!checked);
        }}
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

interface taskProps {
  task: TaskType;
}
