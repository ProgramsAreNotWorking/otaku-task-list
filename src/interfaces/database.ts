import Task from "./task";

export default interface Database {
  createTask: (task: Task) => Promise<DatabaseResult<CrudResults<Task[]>>>;
  deleteTask: (taskId: number) => Promise<DatabaseResult<CrudResults<Task[]>>>;
  updateTask: (task: Task) => Promise<DatabaseResult<CrudResults<Task[]>>>;

  retriveOneTask: (
    taskId: number,
  ) => Promise<DatabaseResult<CrudResults<Task | undefined>>>;

  retriveManyTask: (
    filter: RetriveTasksFilter,
  ) => Promise<DatabaseResult<RetriveManyResult>>;
}

export interface RetriveTasksFilter {
  name?: string;
  state?: string;
  today?: boolean;
}

export interface DatabaseResult<T> {
  successed: boolean;
  data: T;
  error?: string;
}

export interface RetriveManyResult {
  tasks: Task[];
}

export interface CrudResults<T> {
  taskId: IDBValidKey;
  tasks: T;
}
