import Task from "../Task/Task";
import TaskType from "../../interfaces/task";
import styles from "./Tasklist.module.css";

export default function TaskList(props: taskListProps) {
  return (
    <div className={styles.container}>
      <div className={styles.tasklist}>
        {props.taskList.map((task) => (
          <Task key={task.id ?? task.name} task={task} />
        ))}
      </div>
    </div>
  );
}

interface taskListProps {
  taskList: TaskType[];
}
