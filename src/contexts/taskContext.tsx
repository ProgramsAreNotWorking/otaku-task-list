import { createContext } from "react";
import Task from "../classes/task";

const taskContext = createContext((task: Task) => {});

export default taskContext;
