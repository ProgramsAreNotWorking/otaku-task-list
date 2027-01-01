import SearchSVG from "../../utils/SVG/SearcgSVG";
import KeyEventHandler from "../../customHooks/KeyEventHandler";
import AddTaskButton from "./AddTaskButton/AddTaskButton";
import styles from "./SearchBar.module.css";
import { useRef, useState } from "react";
import taskStore from "../../services/taskManager/taskStore";

export default function SearchBar(props: searchBarProps) {
  const [query, setQuery] = useState("");
  const ctrlL = (e: KeyboardEvent) => e.ctrlKey && e.key === "l";
  const ref = useRef<null | HTMLInputElement>(null);

  const focusElement = () => {
    const element = ref.current;
    element?.focus();
  };

  KeyEventHandler(ctrlL, focusElement);

  const applyFilter = () => {
    taskStore.setFilter({ name: query });
  };

  return (
    <div className={styles.container}>
      <div className={styles.bar_container}>
        <input
          ref={ref}
          type="text"
          id="search"
          placeholder="Search Task"
          className={styles.bar}
          value={query}
          onChange={(event) => {
            setQuery(event.target.value);
            taskStore.setFilter({ name: event.target.value });
          }}
        ></input>
        <button
          type="submit"
          title="Search"
          className={styles.search}
          onClick={applyFilter}
        >
          <SearchSVG className={styles.searchIcon} />
        </button>
        <AddTaskButton />
      </div>
    </div>
  );
}

interface searchBarProps {}
