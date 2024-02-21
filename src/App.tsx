import React, { createContext, useEffect, useState } from "react";
import "./app.css";
import UserInfo from "./components/UserInfo/UserInfo";
import SearchBar from "./components/SearchNCreate/SearchBar";
import Background from "./components/Background/Background";
import Tasklist from "./components/Tasklist/Tasklist";
import { task } from "./customTypes/task";
import { filter } from "./customTypes/filter";
import { Filter } from "./contexts/filterContext";

function App() {
  const task: task = {
    name: "sad",
    date: new Date(),
    description: "sdasdasfasdgasfsdagsdasd",
    finished: true,
  };

  const someTask: task[] = [task, task, task];

  const stateChangeFilter = useState<filter>("All");

  return (
    <div className="App">
      <UserInfo></UserInfo>
      <div>
        <Filter.Provider value={stateChangeFilter}>
          <SearchBar />
          <Tasklist tasks={someTask}></Tasklist>
        </Filter.Provider>
      </div>
      <Background></Background>
    </div>
  );
}

export default App;
