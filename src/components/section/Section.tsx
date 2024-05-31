import { task } from "../../customtypes/customTypeTask";
import { getNormalizedDate } from "../../scripts/date";
import List from "../../utils/list/List";
import Task from "../task/Task";
import TaskClass from "../../classes/task";
import styles from "./section.module.css";

export default function Section(props: sectionProps) {
  if (props.tasks.length > 0)
    return (
      <div className={styles.container}>
        <h2>{getNormalizedDate(new Date(props.tasks[0].date))}</h2>
        <List>
          {props.tasks.map((task) => (
            <Task task={task} />
          ))}
        </List>
      </div>
    );

  return <></>;
}

interface sectionProps {
  tasks: TaskClass[];
}
