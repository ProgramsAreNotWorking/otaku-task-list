import { useState } from "react";
import SearchBar from "../components/searchBar/SearchBar";
import styles from "./taskListManager.module.css";
import { task } from "../customtypes/taskCustomtypes";
import FilterSelectorExpansible from "../components/filterSelector/FilterSelector";
export default function TaskListManager() {
  let task: task = {
    name: "name",
    description: "adasd",
    date: Date(),
    finished: false,
  };
  let task2: task = {
    name: "word",
    description: "adasd",
    date: Date(),
    finished: false,
  };
  let task3: task = {
    name: "world",
    description: "adasd",
    date: Date(),
    finished: true,
  };

  const [tasksList, setTasksList] = useState<task[]>([task, task2, task3]); //original task list

  const [tasksListBarReference, setTasksListBarReference] = useState(tasksList); //task list filter by the bar

  const [tasksListReference, setTasksListReference] = useState(tasksList); //task list filter by the filter

  return (
    <div className="container">
      <SearchBar sendResult={setTasksListBarReference} reference={tasksList} />
      <div className="filter">
        <FilterSelectorExpansible
          sendResult={setTasksListReference}
          reference={tasksListBarReference}
        />
      </div>
      <div className="tasklist">
        <p> here listed tasks will be showed </p>
        {tasksListReference.map((task) => (
          <p children={task.name}></p>
        ))}
      </div>
    </div>
  );
}
