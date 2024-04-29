import keyEventHandler from "../scripts/keyEventHandler";
import SearchIcon from "../utils/searchIcon/SearchIcon";
import styles from "./taskListManager.module.css";
import {  useRef } from "react";
export default function TaskListManager() {

    const ctrlL = (e: KeyboardEvent) => e.ctrlKey && e.key === "l";
    const ref = useRef<null | HTMLInputElement>(null);

    const focusElement = () => {
      const element = ref.current;
      element?.focus();
    };
  
    keyEventHandler(ctrlL, focusElement);

    return (
        <div className="container">
            <div className={styles.container}>
                <div className={styles.bar_container}>
                    <input
                        ref={ref}
                        type="text"
                        id="search"
                        placeholder="Search Task"
                        className={styles.bar}
                    ></input>
                    <button type="submit" title="Search" className={styles.search}>
                        <SearchIcon />
                    </button>
                </div>
            </div>
            <div className="filter">
                <p>aqui se filtraran las tareas basado en cirtos criterios</p>
            </div>
            <div className="tasklist">
                <p>aqui se van a en listar las tareas</p>
            </div>
        </div>
    )
}