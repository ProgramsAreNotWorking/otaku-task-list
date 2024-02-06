import SearchSVG from "../../utils/SVG/SearcgSVG";
import AddTaskButton from "./AddTaskButton/AddTaskButton";
import styles from "./SearchBar.module.css";
export default function SearchBar() {
  return (
    <div className={styles.container}>
      <input
        type="text"
        placeholder="Search Task"
        className={styles.bar}
      ></input>
      <button type="submit" title="Search" className={styles.search}>
        <SearchSVG className={styles.searchIcon} />
      </button>
      <AddTaskButton/>
      
    </div>
  );
}
