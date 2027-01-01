import styles from "./AddTaskButton.module.css";
import TaskForm from "../../TaskForm/TaskForm";
import { CreateTaskFormModel } from "../../TaskForm/CreateTaskForm.model";
import modalService from "../../../services/modal/modalService";
import Button from "../../../utils/Button/Button";

export default function AddTaskButton() {
  return (
    <div
      className={styles.container}
      onClick={() =>
        modalService.open(
          <TaskForm
            taskFormModel={new CreateTaskFormModel()}
            submitButton={<Button type="submit">create</Button>}
          />,
        )
      }
    >
      <div className={styles.circle}></div>
    </div>
  );
}
