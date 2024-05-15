import { ChangeEvent, useRef } from "react";
import styles from "./searchBar.module.css";
import keyEventHandler from "../../scripts/keyEventHandler";
import SearchIcon from "../../utils/searchIcon/SearchIcon";
import { task } from "../../customtypes/customTypeTask";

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
    let tasksFiltered: task[] = [];

    if (props.reference.length === 0) return;

    if (event.currentTarget.value.length === 0) {
      props.sendResult(props.reference);
      return;
    }

    for (const task of props.reference)
      for (let letter = 0; letter < task.name.length; letter++) {
        if (
          task.name[letter]?.toLowerCase() !==
          event.currentTarget.value[letter]?.toLowerCase()
        )
          break;
        if (event.currentTarget.value.length - 1 === letter)
          tasksFiltered.push(task);
      }

    props.sendResult(tasksFiltered);

    console.log(tasksFiltered);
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
  sendResult: React.Dispatch<React.SetStateAction<task[]>>;
  reference: task[];
}
