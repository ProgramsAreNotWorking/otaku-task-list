import Task, { TASKFILTERSTATE } from "../../interfaces/task";
import { RetriveTasksFilter } from "../../interfaces/taskManager";
import taskService from "./taskManager";

function filterTasks(tasks: Task[], filter: RetriveTasksFilter): Task[] {
  const nameFilter = filter.name?.trim().toLowerCase() ?? "";
  const stateFilter = filter.state?.trim().toUpperCase() ?? "";
  const todayFilter = filter.today;

  const matchesAllStates = !stateFilter || stateFilter === TASKFILTERSTATE.ALL;

  if (!nameFilter && matchesAllStates && todayFilter === undefined) {
    return tasks;
  }

  const today = new Date();

  return tasks.filter((task) => {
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

export class TaskStore {
  private tasks: Task[] = [];
  private filter: RetriveTasksFilter = {};
  private snapshot: Task[] = [];
  private listeners = new Set<() => void>();
  private loading: Promise<Task[]> | null = null;

  subscribe = (listener: () => void): (() => void) => {
    this.listeners.add(listener);

    return () => {
      this.listeners.delete(listener);
    };
  };

  getSnapshot = (): Task[] => this.snapshot;

  setFilter = (filter: RetriveTasksFilter): void => {
    this.filter = { ...filter };

    this.snapshot = filterTasks(this.tasks, this.filter);
    this.notify();
  };

  load = async (): Promise<Task[]> => {
    if (this.loading === null) {
      this.loading = this.refresh().catch((error) => {
        this.loading = null;
        throw error;
      });
    }

    return await this.loading;
  };

  createTask = async (task: Task): Promise<Task[]> => {
    await taskService.createTask(task);
    return await this.refresh();
  };

  updateTask = async (task: Task): Promise<Task[]> => {
    await taskService.updateTask(task);
    return await this.refresh();
  };

  deleteTask = async (taskId: number): Promise<Task[]> => {
    await taskService.deleteTask(taskId);
    return await this.refresh();
  };

  private async refresh(): Promise<Task[]> {
    this.tasks = await taskService.retriveManyTask({});
    this.snapshot = filterTasks(this.tasks, this.filter);
    this.notify();

    return this.tasks;
  }

  private notify(): void {
    this.listeners.forEach((listener) => listener());
  }
}

const taskStore = new TaskStore();

export default taskStore;
