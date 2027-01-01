import styles from "./AddTaskButton.module.css";
import TaskForm from "../../TaskForm/TaskForm";
import modalService from "../../../services/modal/modalService";

export default function AddTaskButton() {
  return (
    <div
      className={styles.container}
      onClick={() => modalService.open(<TaskForm />)}
    >
      <div className={styles.circle}></div>
    </div>
  );
}
