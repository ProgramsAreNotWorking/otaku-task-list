import { ChangeEvent, useRef } from "react";
import styles from "./searchBar.module.css";
import keyEventHandler from "../../scripts/keyEventHandler";
import SearchIcon from "../../utils/searchIcon/SearchIcon";
import { task } from "../../customtypes/customTypeTask";
import Task from "../../classes/task";

export default function SearchBar(props: searchBarProps) {
  //make ctrlL comand
  const ctrlL = (e: KeyboardEvent) => e.ctrlKey && e.key === "l";
  const ref = useRef<null | HTMLInputElement>(null);

  //focus search bar when you press que comando
  const focusElement = () => {
    const element = ref.current;
    element?.focus();
  };
  //start event and action
  keyEventHandler(ctrlL, focusElement);

  //filter tasks by the input value
  const toFilterTasks = (event: ChangeEvent<HTMLInputElement>) => {
    let input = event.currentTarget.value;

    //if there aren't elements on the matrix gonna return
    if (!props.reference) return;
    if (props.reference.length === 0) return;

    //if there aren't text in the bar it gonna return the reference without changes
    if (event.currentTarget.value.length === 0) {
      props.sendResult(props.reference);
      return;
    }

    let tasksFiltered = props.reference.map((taskList) => {
      return taskList.filter((task) => {
        return task.name.substring(0, input.length) === input;
      });
    });

    props.sendResult(tasksFiltered);
  };

  return (
    <div className={styles.container}>
      <input
        ref={ref}
        type="text"
        id="search"
        placeholder="Search Task"
        onChange={toFilterTasks}
        onFocus={() => console.log("fiu")}
        className={styles.bar}
      ></input>
      <div className={styles.iconContainer}>
        <SearchIcon className={styles.icon} />
      </div>
    </div>
  );
}

interface searchBarProps {
  sendResult: React.Dispatch<React.SetStateAction<Task[][] | undefined>>;
  reference: Task[][] | undefined;
}
