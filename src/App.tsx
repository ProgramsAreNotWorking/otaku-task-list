import React from 'react';
import { taskDTO } from './components/task/task.model';
import Task from './components/task/Task';


function App() {

  const task:taskDTO = {
    name:"matematica",
    description:"tengo que subir la practica de matematica a la plataforma",
    date:new Date()
  }

  return (
    <div className="App">
        <Task task={task}></Task>
    </div>
  );
}

export default App;
