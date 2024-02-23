import { useContext } from "react";
import styles from "./AddTaskButton.module.css";
import { ManageTaskContext } from "../../../contexts/taskContext";
import { randomInt } from "crypto";
export default function AddTaskButton() {
  const [addTask, removeTask] = useContext(ManageTaskContext);

  return (
    <div
      className={styles.container}
      onClick={() => {
        let milliseonds = new Date().getMilliseconds();
        if (milliseonds > 500) {
          addTask({
            name: "otaku task list",
            description: "tengo que terminar esta web, conio",
            date: new Date(),
            finished: true,
          });
        } else {
          if (milliseonds > 200 && milliseonds < 500) {
            addTask({
              name: "otaku task list",
              description: "tengo que terminar esta web, conio",
              date: new Date(2024, 1, new Date().getDay() + 4, 21, 23),
              finished: false,
            });
          } else
            addTask({
              name: "otaku task list",
              description: "tengo que terminar esta web, conio",
              date: new Date(2024, 1, new Date().getDay() + 4, 21, 23),
              finished: true,
            });
        }
      }}
    >
      <div className={styles.circle}></div>
    </div>
  );
}
