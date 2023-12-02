import TaskList from "../task/TaskList";
import { taskDTO } from "../task/task.model";
import styles from "./section.module.css";

export default function Section(props: sectionProps) {
    const SECTION_NAME = props.taskList[0].date.toDateString();

    return (
        <div className={styles.section}>
            <div>
                <h2 className={styles.section_title}>
                    {SECTION_NAME}
                </h2>
            </div>
            <div className={styles.divitionLine}></div>
            <TaskList taskList={props.taskList} />
        </div>
    )

}

interface sectionProps {
    taskList: taskDTO[]
}