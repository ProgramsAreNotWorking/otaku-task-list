import { useEffect, useState } from "react";
import SearchBar from "../components/searchBar/SearchBar";
import styles from "./taskListManager.module.css";
import { task } from "../customtypes/customTypeTask";
import { compareDates, createDate, getNormalizedDate } from "../scripts/date";
import List from "../utils/list/List";
import Section from "../components/section/Section";
import { dictionary } from "../customtypes/customTypeDictionary";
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

  const [tasksMatrixReference, setTaskMatrixReference] = useState<task[][]>(); //original task list

  const [tasksMatrix, setTasksMatrix] = useState(tasksMatrixReference); //task list filter by the bar

  const addTask = (task: task) => {
    setTaskMatrixReference((prevMatrix) => {
      // Crear una copia profunda de la matriz para evitar la mutación directa
      const matrixClone = prevMatrix
        ? [...prevMatrix.map((row) => [...row])]
        : [];

      if (matrixClone.length > 0)
        for (let i = 0; i < matrixClone.length; i++) {
          if (compareDates(matrixClone[i][0].date, task.date)) {
            matrixClone[i].push(task);
            console.log("s");
            break;
          }

          if (i === matrixClone.length - 1) matrixClone.push([task]);
        }
      else matrixClone.push([task]);

      return matrixClone;
    });
  };

  return (
    <div className="container">
      {/* <SearchBar sendResult={tasksMatrix} reference={tasksMatrixReference} /> */}
      <div className="filter"></div>
      <button
        onClick={() => {
          addTask(task);
        }}
      ></button>
      <button
        onClick={() => {
          addTask(task3);
        }}
      ></button>
      <div className="tasklist">
        {tasksMatrixReference?.map((taskArray) => (
          <Section tasks={taskArray} />
        ))}
      </div>
    </div>
  );
}
