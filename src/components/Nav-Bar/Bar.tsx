import Task_Modal from "../Task_Modal/Task_Modal";
import styles from "./bar.module.css";

export default function NavBar(){
    return(
        <div className={styles.navigation_bar}>
            <div className={styles.navigation_buttons}>
                <button type="button" className={styles.menuButton}>menu</button>
                <button type="button" className={styles.addTaskButton}>+</button>
            </div>
        </div>
    )
}