import Task from "./task";

export default interface TaskManager {
  createTask: (task: Task) => Promise<Task[]>;
  deleteTask: (taskId: number) => Promise<Task[]>;
  updateTask: (task: Task) => Promise<Task[]>;
  retriveOneTask: (taskId: number) => Promise<Task | undefined>;
  retriveManyTask: (filter: RetriveTasksFilter) => Promise<Task[]>;
}

export interface RetriveTasksFilter {
  name?: string;
  state?: string;
  today?: boolean;
}
