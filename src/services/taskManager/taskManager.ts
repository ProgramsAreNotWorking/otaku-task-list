import TaskManager, { RetriveTasksFilter } from "../../interfaces/taskManager";
import Task, { TASKFILTERSTATE } from "../../interfaces/task";
import { IndexDB } from "../database/indexDB";

export class TaskService implements TaskManager {
  private database = new IndexDB("task");
  private listeners = new Set<(tasks: Task[]) => void>();

  subscribe(listener: (tasks: Task[]) => void): () => void {
    this.listeners.add(listener);

    return () => {
      this.listeners.delete(listener);
    };
  }

  async createTask(task: Task): Promise<Task[]> {
    await this.database.add(task);
    return this.changed();
  }

  async deleteTask(taskId: number): Promise<Task[]> {
    await this.database.delete(taskId);
    return this.changed();
  }

  async updateTask(task: Task): Promise<Task[]> {
    if (task.id === undefined) {
      throw new Error("task must have a valid id");
    }

    await this.database.put(task);
    return this.changed();
  }

  private async changed(): Promise<Task[]> {
    const tasks = await this.database.getAll<Task>();
    this.listeners.forEach((listener) => listener(tasks));
    return tasks;
  }

  async retriveOneTask(taskId: number): Promise<Task | undefined> {
    return await this.database.get<Task>(taskId);
  }

  async retriveManyTask(
    filter: RetriveTasksFilter = {}
  ): Promise<Task[]> {
    const allTasks = await this.database.getAll<Task>();

    const nameFilter = filter.name?.trim().toLowerCase() ?? "";
    const stateFilter = filter.state?.trim().toUpperCase() ?? "";
    const todayFilter = filter.today;

    const matchesAllStates =
      !stateFilter || stateFilter === TASKFILTERSTATE.ALL;

    if (!nameFilter && matchesAllStates && todayFilter === undefined) {
      return allTasks;
    }

    const today = new Date();

    return allTasks.filter((task) => {
      const matchesName =
        !nameFilter || task.name.toLowerCase().includes(nameFilter);

      const matchesState =
        matchesAllStates || task.state.toUpperCase() === stateFilter;

      const taskDate = new Date(task.date);
      const isTaskToday =
        taskDate.getFullYear() === today.getFullYear() &&
        taskDate.getMonth() === today.getMonth() &&
        taskDate.getDate() === today.getDate();

      const matchesToday =
        todayFilter === undefined ? true : isTaskToday === todayFilter;

      return matchesName && matchesState && matchesToday;
    });
  }
}

const taskService = new TaskService();

export default taskService;
