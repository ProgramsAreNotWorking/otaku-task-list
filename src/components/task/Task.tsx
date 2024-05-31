import { useContext, useEffect, useState } from "react";
import taskContext from "../../contexts/taskContext";
import task from "../../classes/task";

export default function Task(props: taskProps) {
  const [finished, setFinished] = useState(props.task.finished);

  const context = useContext(taskContext);

  const toggleState = () => {
    setFinished(!finished);
    props.task.finished = !finished;
  };

  useEffect(() => {
    context(props.task);
  }, [finished, props.task]);

  return (
    <div>
      <input type="checkbox" checked={finished} onClick={toggleState} />
      <h3>{props.task.name}</h3>
      <p>{props.task.description}</p>
      <p>V</p>
      {/*this is the arrow*/}
    </div>
  );
}

interface taskProps {
  task: task;
}
