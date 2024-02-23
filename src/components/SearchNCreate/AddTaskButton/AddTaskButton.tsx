import { useContext, useState } from "react";
import styles from "./AddTaskButton.module.css";
import CreateTaskForm from "../../CreateTaskForm/CreateTaskForm"
export default function AddTaskButton() {

  const [openModal, setOpenModal] = useState(false);

  

  return (
    <div className={styles.container} onClick={() => setOpenModal(true)}>
      <div className={styles.circle}></div>
      {openModal ? (
        <CreateTaskForm closeModal={setOpenModal}/>
      ) : (
        <></>
      )}
    </div>
  );
}
