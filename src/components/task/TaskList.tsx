import Task from "./Task";
import { taskDTO } from "./task.model";
import styles from "./task.module.css";

export default function TaskList(props:taskListProps) {
    return(
        <div className={styles.taskList}>
            {props.taskList.map((task) => <Task task={task}></Task> )}
        </div>
    )
}

interface taskListProps {
    taskList:taskDTO[]
}