import { createContext } from "react";
import Task from "../Classes/Task";

type TaskManagerFuction = (newTask:Task) => void

const ManageTaskContext = createContext<TaskManagerFuction[]>([]);

export {ManageTaskContext}