import { useState } from "react";
import { task } from "../../customTypes/task";

export function TaskHandler() {
  const [taskList, setTaskList] = useState<task[]>([]);

  const addTask = (newTask: task) => {
    setTaskList([...taskList, newTask]);
  };

  const removeTask = (removeTask: task) => {
    let list = taskList;
    const index = list.indexOf(removeTask);
    list.slice(index, index + 1);

    setTaskList(list.slice(index, index + 1));
  };

  return  {addTask, taskList, removeTask}
}
