import { useEffect, useState } from "react";
import "./app.css";
import UserInfo from "./components/UserInfo/UserInfo";
import SearchBar from "./components/SearchNCreate/SearchBar";
import Background from "./components/Background/Background";
import Tasklist from "./components/Tasklist/Tasklist";
import { task } from "./customTypes/task";
import { filter } from "./customTypes/filter";
import { FilterContext } from "./contexts/filterContext";
import { ManageTaskContext } from "./contexts/taskContext";

function App() {
  const myTask: task = {
    name: "",
    description: "",
    date: new Date(),
    finished: false,
  };

  const [taskList, setTaskList] = useState<task[]>([]);

  const addTask = (newTask: task) => {
    setTaskList([...taskList, newTask]);
    console.log(taskList)
  };

  const removeTask = (removeTask: task) => {
    let list = taskList;
    const index = list.indexOf(removeTask);
    list.slice(index, index + 1);

    setTaskList(list.slice(index, index + 1));
  };

  const stateChangeFilter = useState<filter>("All");

  return (
    <div className="App">
      <UserInfo></UserInfo>
      <div>
        <FilterContext.Provider value={stateChangeFilter}>
          <ManageTaskContext.Provider value={[addTask, removeTask]}>
            <SearchBar/>
          </ManageTaskContext.Provider>
          {taskList ? <Tasklist tasks={taskList}></Tasklist> : <></>}
        </FilterContext.Provider>
      </div>
      <Background></Background>
    </div>
  );
}

export default App;
