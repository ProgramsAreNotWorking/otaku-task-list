import "./app.css";
import { useEffect, useState, useSyncExternalStore } from "react";
import Background from "./components/Background/Background";
import SearchBar from "./components/SearchNCreate/SearchBar";
import TaskList from "./components/Tasklist/Tasklist";
import CurrentDate from "./utils/currentDate/CurrentDate";
import SettingsButton from "./components/configuration/SettingsButton";
import ModalHost from "./components/ModalHost/ModalHost";
import settingsStore from "./services/configuration/settingsStore";
import taskStore from "./services/taskManager/taskStore";

function App() {
  const taskList = useSyncExternalStore(
    taskStore.subscribe,
    taskStore.getSnapshot,
  );
  const settings = useSyncExternalStore(
    settingsStore.subscribe,
    settingsStore.getSnapshot,
  );
  const [background, setBackground] = useState<string | undefined>(undefined);

  useEffect(() => {
    taskStore.load();
    settingsStore.load();
  }, []);

  useEffect(() => {
    if (!settings.background) {
      setBackground(undefined);
      return;
    }

    const objectUrl = URL.createObjectURL(settings.background);
    setBackground(objectUrl);

    return () => {
      URL.revokeObjectURL(objectUrl);
    };
  }, [settings.background]);

  return (
    <div className="App">
      <Background background={background} />
      <header>
        <div className="greeter">
          <p>Hello, {settings.username ?? "user"}</p>
          <CurrentDate />
        </div>
        <div className="user_config">
          <SettingsButton />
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
