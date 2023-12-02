import React from 'react';
import { taskDTO } from './components/task/task.model';
import Section from './components/section/Section';
import NavBar from './components/Nav-Bar/Bar';
import "./app.css"
import Task_Modal from './components/Task_Modal/Task_Modal';


function App() {

  const task: taskDTO = {
    name: "matematica",
    description: "tengo que subir la practica de matematica a la plataforma",
    date: new Date()
  }


  const taskList: taskDTO[] = [
    {
      name: "matematica",
      description: "tengo que subir la practica de matematica a la plataforma",
      date: new Date()
    },
    {
      name: "matematica",
      description: "tengo que subir la practica de matematica a la plataforma",
      date: new Date()
    },
    {
      name: "matematica",
      description: "tengo que subir la practica de matematica a la plataforma",
      date: new Date()
    }
  ]

  const taskList2: taskDTO[] = [
    {
      name: "matematica",
      description: "tengo que subir la practica de matematica a la plataforma",
      date:new Date("2022-03-01T13:45:30")
    },
    {
      name: "matematica",
      description: "tengo que subir la practica de matematica a la plataforma",
      date: new Date()
    },
    {
      name: "matematica",
      description: "tengo que subir la practica de matematica a la plataforma",
      date: new Date()
    }
  ]

  return (
    <div className="App">
      <NavBar />
      <Section taskList={taskList} />
      <Section taskList={taskList2} />
      <Section taskList={taskList2} />
      <Section taskList={taskList2} />
      <Section taskList={taskList2} />
      <Task_Modal />
    </div>
  );
}

export default App;
