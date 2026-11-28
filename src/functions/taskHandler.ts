import { useState } from "react";
import Task from "../interfaces/task";

export function TaskHandler() {
  const [taskList, setTaskList] = useState<Task[]>([]);

  const addTask = (newTask: Task) => {
    setTaskList([...taskList, newTask]);
  };

  const removeTask = (removeTask: Task) => {
    let list = taskList;
    const index = list.indexOf(removeTask);
    list.slice(index, index + 1);

    setTaskList(list.slice(index, index + 1));
  };

  return { addTask, taskList, removeTask };
}
