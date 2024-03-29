import { useState } from "react";
import Background from "../../components/Background/Background";
import TaskList from "../../components/Tasklist/Tasklist";
import UserInfo from "../../components/UserInfo/UserInfo";
import { filter } from "../../customTypes/filter";
import { ManageTaskContext} from "../../contexts/taskContext";
import SearchBar from "../../components/Tasklist/SearchNCreate/SearchBar";
import Task from "../../Classes/Task";

export default function TaskManager() {
  const [filterValue, setFilterValue] = useState<filter>("Today");

  const [taskList, setTaskList] = useState<Task[]>([]);

  const addTask = (newTask: Task) => {
    setTaskList([...taskList, newTask]);
  };

  const modTask = (taskData: Task) => {
    let taskToUpdate = taskList.find((task) => task.ID === taskData.ID);
    
    if(taskToUpdate)
      taskToUpdate = taskData;
  }

  const removeTask = (removeTask: Task) => {
    let list = taskList;
    const index = list.indexOf(removeTask);
    list.slice(index, index + 1);

    setTaskList(list.slice(index, index + 1));
  };

  return (
    <div className="App">
      <UserInfo></UserInfo>
      <div>
        <ManageTaskContext.Provider value={[addTask, modTask]}>
          <SearchBar setFilterValue={setFilterValue}></SearchBar>
          <TaskList taskList={taskList} filterValue={filterValue}></TaskList>
        </ManageTaskContext.Provider>
      </div>
      <Background></Background>
    </div>
  );
}
