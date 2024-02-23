import { useContext, useState } from "react";
import styles from "./filterTask.module.css";
import FilterOption from "./FilterOption/FilterOption";
import DirectionArrowSVG from "../../../utils/SVG/DownArrowSVG";
import { filter } from "../../../customTypes/filter";
import { FilterContext } from "../../../contexts/filterContext";

export default function FilterTask(props: filterTaskProps) {

  const [optionsExpanded, setOptionsExpanded] = useState(false);
  const [filterSelected, setFilterSelected] = useState<filter>("All");

  const [filterValue, setFilterValue] = useContext(FilterContext);

  const selectFilter = (n: filter) => {
    setFilterSelected(n);
    setOptionsExpanded(false);
    setFilterValue(n);
  };

  return (
    <div className={styles.container + " " + props.className}>
      <button
        className={styles.expander}
        type="button"
        onClick={() => setOptionsExpanded(!optionsExpanded)}
        name="expander"
      >
        {filterSelected}

        <DirectionArrowSVG
          expanded={optionsExpanded}
          className={styles.arrow}
        />
      </button>
      {optionsExpanded ? (
        <div className={styles.options_container}>
          <div className={styles.separator}></div>
          <FilterOption onClick={() => selectFilter("ToDo")}>ToDo</FilterOption>
          <FilterOption onClick={() => selectFilter("Finished")}>Finished</FilterOption>
          <FilterOption onClick={() => selectFilter("All")}>All</FilterOption>
          <FilterOption onClick={() => selectFilter("Today")}>Today</FilterOption>
        </div>
      ) : (
        <div></div>
      )}
    </div>
  );
}

interface filterTaskProps {
  className: string;
}

FilterTask.defaultProps = {
  className: "",
};
