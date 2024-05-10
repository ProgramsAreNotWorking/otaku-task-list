import { useState } from "react";
import SearchBar from "../components/searchBar/SearchBar";
import styles from "./taskListManager.module.css";
import { task } from "../customtypes/customTypeTask";
import { createDate } from "../scripts/date";
import List from "../utils/list/List";
import Section from "../components/section/Section";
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
    date: createDate(2025, 4, 1).toString(),
    finished: true,
  };

  const [tasksList, setTasksList] = useState<task[]>([task, task2, task3]); //original task list

  const [tasksListBarReference, setTasksListBarReference] = useState(tasksList); //task list filter by the bar

  let listOfTasksByDate = [[]];

  return (
    <div className="container">
      <SearchBar sendResult={setTasksListBarReference} reference={tasksList} />
      <div className="filter"></div>
      <div className="tasklist">
        <Section tasks={tasksListBarReference} />
      </div>
    </div>
  );
}
