import Task from "./task";

export default interface Database {
  createTask: (task: Task) => Task[];
  deleteTask: (task: Task) => Task[];
  updateTask: (task: Task) => Task[];
  retriveOneTask: (taskId: number) => Task;
  retriveManyTask: () => Task[];
}
