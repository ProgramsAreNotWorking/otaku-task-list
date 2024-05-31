import { useEffect, useState } from "react";
import SearchBar from "../components/searchBar/SearchBar";
import { compareDates } from "../scripts/date";
import Section from "../components/section/Section";
import CreateNewTaskForm from "../components/createNewTaskForm/CreateNewTaskForm";
import Task from "../classes/task";

import taskContext from "../contexts/taskContext";

export default function TaskListManager() {
  const [tasksMatrix, setTaskMatrix] = useState<Task[][]>(); //original task list

  const [tasksMatrixFiltered, setTasksMatrixFiltered] = useState(tasksMatrix); //task list filter by the bar

  //add new task inside the tasks matrix
  const addTask = (task: Task) => {
    setTaskMatrix((prevMatrix) => {
      // Crear una copia profunda de la matriz para evitar la mutación directa
      const matrixClone = prevMatrix
        ? [...prevMatrix.map((row) => [...row])]
        : [];

      if (!(matrixClone.length > 0)) {
        matrixClone.push([task]);
        return matrixClone;
      }

      //if matrixClone have any element, the for gonna see if there is one element with the same date than task provided
      //if there is, it gonna be added to the matrix in que same list than the copared element.
      for (let i = 0; i < matrixClone.length; i++) {
        if (compareDates(matrixClone[i][0].date, task.date)) {
          matrixClone[i].push(task);
          return matrixClone;
        }
      }

      matrixClone.push([task]);

      return matrixClone;
    });
  };

  const updateTask = (task: Task) => {
    setTaskMatrix((prevMatrix) => {
      // Crear una copia profunda de la matriz para evitar la mutación directa
      const matrixClone = prevMatrix
        ? [...prevMatrix.map((row) => [...row])]
        : [];

      for (let i = 0; i < matrixClone.length; i++) {
        if (compareDates(matrixClone[i][0].date, task.date))
          for (let n = 0; i < matrixClone[n].length; i++) {
            if (matrixClone[i][n].id === task.id) matrixClone[i][n] = task;
          }
      }

      return matrixClone;
    });
  };

  useEffect(() => {
    setTasksMatrixFiltered(tasksMatrix);
  }, [tasksMatrix]);

  return (
    <div className="container">
      <div>
        <SearchBar
          sendResult={setTasksMatrixFiltered}
          reference={tasksMatrix}
        />
        <CreateNewTaskForm createTaskFunction={addTask} />
      </div>
      <div className="tasklist">
        <button onClick={() => alert(JSON.stringify(tasksMatrixFiltered))}>
          dasd
        </button>
        <taskContext.Provider value={updateTask}>
          {tasksMatrix?.map((taskArray) => (
            <Section tasks={taskArray} />
          ))}
        </taskContext.Provider>
      </div>
    </div>
  );
}
