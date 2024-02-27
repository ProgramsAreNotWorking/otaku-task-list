import { useContext, useState } from "react";
import styles from "./AddTaskButton.module.css";
import CreateTaskForm from "../../CreateTaskForm/CreateTaskForm"
export default function AddTaskButton() {

  const [modal, setModal] = useState(false);

  

  return (
    <div className={styles.container} onClick={() => setModal(true)}>
      <div className={styles.circle}></div>
      {modal ? (
        <CreateTaskForm closeModal={setModal}/>
      ) : (
        <></>
      )}
    </div>
  );
}
