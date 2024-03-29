import Task from "../Task/Task";
import { filter } from "../../customTypes/filter";
import { getTaskData } from "../../functions/getTaskData";
import styles from "./Tasklist.module.css";
import classTask from "../../Classes/Task";

export default function TaskList(props: taskListProps) {
  return (
    <div className={styles.tasklist}>
      {props.taskList.map((task) =>
        props.filterValue === "All"? <Task task={task}/>: getTaskData(task).map((data) =>
          data === props.filterValue ? <Task task={task} /> : <></>
        )
      )}
    </div>
  );
}

interface taskListProps {
  taskList: classTask[];
  filterValue: filter;
}
