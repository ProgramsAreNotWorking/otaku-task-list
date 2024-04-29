import TaskListManager from "../../containers/TaskListManager";
import SettingIcon from "../../utils/settingIcon/SettingIcon";
import styles from "./taskManager.module.css";

export default function TaskManager() {
    return(
        <>
            <div className={styles.container}>
                <div className={styles.userInfo}>
                    <h2>User Name</h2>
                    <p>Date</p>
                </div>
                <div className={styles.settings}>
                    <SettingIcon/>
                    <img className={styles.userAvatar} src="https://www.wikihow.com/images/1/13/Draw-Goku-Step-33.jpg" width={90}></img>
                </div>
                <div className="manager">
                <TaskListManager></TaskListManager>
                </div>

            </div>
        </>
    )
}