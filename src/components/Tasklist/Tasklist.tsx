import Task from "../Task/Task";
import { task as TaskType } from "../../interfaces/task";
import styles from "./Tasklist.module.css";

export default function TaskList(props: taskListProps) {
  return (
    <div className={styles.tasklist}>
      {props.taskList.map((task) => (
        <Task task={task} />
      ))}
      )
    </div>
  );
}

interface taskListProps {
  taskList: TaskType[];
}
