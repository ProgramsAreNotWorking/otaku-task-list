import SearchSVG from "../../utils/SVG/SearcgSVG";
import KeyEventHandler from "../../utils/KeyEventHandler";
import AddTaskButton from "./AddTaskButton/AddTaskButton";
import styles from "./SearchBar.module.css";
import { useContext, useRef } from "react";
import Select from "../../utils/FilterTask/Select";
import { FilterContext } from "../../contexts/filterContext";
import { filter } from "../../customTypes/filter";
export default function SearchBar() {
  const ctrlL = (e: KeyboardEvent) => e.ctrlKey && e.key === "l";
  const ref = useRef<null | HTMLInputElement>(null);

  const focusElement = () => {
    const element = ref.current;
    element?.focus();
  };

  KeyEventHandler(ctrlL, focusElement);

  const [filterValue, setFilterValue] = useContext(FilterContext);

  const selectHandler = (e:filter) => {
    setFilterValue(e);
  }

  return (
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
          <SearchSVG className={styles.searchIcon} />
        </button>
        <AddTaskButton />
      </div>
      <Select
        className={styles.filter}
        options={["Today", "ToDo", "Finished", "All"]}
        onChange={selectHandler}
      ></Select>
    </div>
  );
}
