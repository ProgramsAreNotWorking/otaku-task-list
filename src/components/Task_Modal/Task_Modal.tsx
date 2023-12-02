import { taskDTO } from "../task/task.model";
import styles from "./task_Modal.module.css";

export default function Task_Modal(props: task_ModalPorps) {
    return (
        <div className={styles.modal_container}>
            <dialog className={styles.modal} open={true}>
                <h2>mi modal</h2>
            </dialog>
        </div>
    )
}

interface task_ModalPorps {
    task: taskDTO
}

Task_Modal.defaultProps = {
    task: {
        name: "",
        description: "",
        date: new Date
    }
}