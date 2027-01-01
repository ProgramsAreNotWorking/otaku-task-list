import "./app.css";
import { useEffect, useState } from "react";
import Background from "./components/Background/Background";
import SearchBar from "./components/SearchNCreate/SearchBar";
import TaskList from "./components/Tasklist/Tasklist";
import CurrentDate from "./utils/currentDate/CurrentDate";
import SettingsSVG from "./utils/SVG/SettingsSVG";
import UserSVG from "./utils/SVG/UserSVG";
import ModalHost from "./components/ModalHost/ModalHost";
import Task from "./interfaces/task";
import settingsService from "./services/configuration/settings";
import taskService from "./services/taskManager/taskManager";

function App() {
  const [taskList, setTaskList] = useState<Task[]>([]);
  const [background, setBackground] = useState<string | undefined>(undefined);

  useEffect(() => {
    const unsubscribe = taskService.subscribe(setTaskList);

    taskService.retriveManyTask({}).then(setTaskList);

    return unsubscribe;
  }, []);

  useEffect(() => {
    let objectUrl: string | undefined;
    let cancelled = false;

    settingsService.getBackground().then((blob) => {
      if (!blob || cancelled) return;

      objectUrl = URL.createObjectURL(blob);
      setBackground(objectUrl);
    });

    return () => {
      cancelled = true;
      if (objectUrl) URL.revokeObjectURL(objectUrl);
    };
  }, []);

  return (
    <div className="App">
      <Background background={background} />
      <header>
        <div className="greeter">
          <p>Hello, user</p>
          <CurrentDate />
        </div>
        <div className="user_config">
          <SettingsSVG className="" />
        </div>
      </header>
      <div>
        <SearchBar />
        <TaskList taskList={taskList} />
      </div>
      <ModalHost />
    </div>
  );
}

export default App;
