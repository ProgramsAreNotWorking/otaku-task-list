import { taskDTO } from "./task.model"
import styles from "./task.module.css"

export default function Task(props: taskProps) {
    const dateConfig = { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit', second: '2-digit' };

    return (
        <button className={styles.task}>
            <h3 className={styles.task_name}>{props.task.name}</h3>
            <div>
                <p className={styles.task_date}>{props.task.date.toLocaleDateString('es-ES')}</p>
            </div>
        </button>
    )
}

interface taskProps {
    task: taskDTO
}