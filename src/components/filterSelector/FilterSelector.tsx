import { useEffect, useState } from "react";
import { task } from "../../customtypes/taskCustomtypes";

export default function FilterSelectorExpansible(
  props: filterSelectorExpansibleProps
) {
  const [open, setOpen] = useState(false);

  type filtersTypes = "All" | "Today" | "Finished" | "Todo"; //my custom type of filters

  const [currentFilter, setCurrentFilter] = useState<filtersTypes>("All");

  const onClickHandler = (filter: filtersTypes) => {
    setCurrentFilter(filter);
    setOpen(false);
  };

  //filter tasks by criterion
  const toFilterTasks = () => {
    let tasksFiltered: task[] = [];

    if (currentFilter === "All") {
      console.log(props.reference);
      props.sendResult(props.reference);
      return;
    }

    filterCriterion("Today", (task) => {
      if (task.date === Date()) tasksFiltered.push(task);
    });

    filterCriterion("Finished", (task) => {
      if (task.finished === true) tasksFiltered.push(task);
    });

    filterCriterion("Todo", (task) => {
      if (task.finished === false) tasksFiltered.push(task);
    });

    props.sendResult(tasksFiltered);
  };

  const filterCriterion = (
    filter: filtersTypes,
    criterion: (task: task) => void | undefined
  ) => {
    if (currentFilter === filter) {
      props.reference.forEach(criterion);
    }
  };

  useEffect(() => {
    toFilterTasks();
    console.log(currentFilter);
  }, [currentFilter]);

  return (
    <div>
      <button
        onClick={() => {
          setOpen(!open);
        }}
      >
        {currentFilter}
      </button>
      {open && (
        <div>
          <button onClick={() => onClickHandler("All")}>All</button>
          <button onClick={() => onClickHandler("Today")}>Today</button>
          <button onClick={() => onClickHandler("Finished")}>Finished</button>
          <button onClick={() => onClickHandler("Todo")}>Todo</button>
        </div>
      )}
    </div>
  );
}

interface filterSelectorExpansibleProps {
  reference: task[];
  sendResult: React.Dispatch<React.SetStateAction<task[]>>;
}
