import { createContext } from "react";
import { task } from "../customTypes/task";

const ManageTaskContext = createContext([(newTask:task)=>{}, (newTask:task) =>{}]);

export {ManageTaskContext}