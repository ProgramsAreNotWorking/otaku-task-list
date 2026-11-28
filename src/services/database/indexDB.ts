import Database, {
  CrudResults,
  DatabaseResult,
  RetriveManyResult,
  RetriveTasksFilter,
} from "../../interfaces/database";
import { IDBPDatabase, openDB } from "idb";
import Task, { TASK_FILTER_STATE, TASK_STATE } from "../../interfaces/task";
import { DB_NAME, DB_VERSION, TASK_STORE } from "../../constants/DateConstants";

export class IndexDB implements Database {
  private db: IDBPDatabase<unknown> | null = null;

  private async openDB(): Promise<IDBPDatabase<unknown>> {
    if (this.db !== null) return this.db;

    this.db = await openDB(DB_NAME, DB_VERSION, {
      upgrade(db) {
        if (!db.objectStoreNames.contains(TASK_STORE)) {
          db.createObjectStore(TASK_STORE, {
            keyPath: "id",
            autoIncrement: true,
          });
        }
      },
    });

    return this.db;
  }

  async createTask(task: Task): Promise<DatabaseResult<CrudResults<Task[]>>> {
    const db = await this.openDB();

    try {
      const taskId = await db.add(TASK_STORE, task);
      const tasks: Task[] = await db.getAll(TASK_STORE);

      return {
        successed: true,
        data: { taskId, tasks },
      };
    } catch (error) {
      return {
        successed: false,
        data: { taskId: 0, tasks: [] },
        error: error instanceof Error ? error.message : String(error),
      };
    }
  }

  async deleteTask(
    taskId: number,
  ): Promise<DatabaseResult<CrudResults<Task[]>>> {
    const db = await this.openDB();

    try {
      await db.delete(TASK_STORE, taskId);
      const tasks: Task[] = await db.getAll(TASK_STORE);

      return {
        successed: true,
        data: { taskId, tasks },
      };
    } catch (error) {
      return {
        successed: false,
        data: { taskId, tasks: [] },
        error: error instanceof Error ? error.message : String(error),
      };
    }
  }

  async updateTask(task: Task): Promise<DatabaseResult<CrudResults<Task[]>>> {
    const db = await this.openDB();

    if (task.id === undefined) {
      return {
        successed: false,
        data: { taskId: 0, tasks: [] },
        error: "task must have a valid id",
      };
    }

    const taskId = task.id;

    try {
      await db.put(TASK_STORE, task);
      const tasks: Task[] = await db.getAll(TASK_STORE);

      return {
        successed: true,
        data: { taskId, tasks },
      };
    } catch (error) {
      return {
        successed: false,
        data: { taskId, tasks: [] },
        error: error instanceof Error ? error.message : String(error),
      };
    }
  }

  async retriveOneTask(
    taskId: number,
  ): Promise<DatabaseResult<CrudResults<Task | undefined>>> {
    const db = await this.openDB();

    if (taskId === undefined) {
      return {
        successed: false,
        data: { taskId, tasks: undefined },
        error: "task must have a valid id",
      };
    }

    try {
      const task: Task | undefined = await db.get(TASK_STORE, taskId);

      return {
        successed: true,
        data: { taskId, tasks: task },
      };
    } catch (error) {
      return {
        successed: false,
        data: { taskId, tasks: undefined },
        error: error instanceof Error ? error.message : String(error),
      };
    }
  }

  async retriveManyTask(
    filter: RetriveTasksFilter,
  ): Promise<DatabaseResult<RetriveManyResult>> {
    const db = await this.openDB();

    try {
      const allTasks: Task[] = await db.getAll(TASK_STORE);

      const nameFilter = filter?.name?.trim().toLowerCase() ?? "";
      const stateFilter = filter?.state?.trim().toUpperCase() ?? "";
      const todayFilter = filter?.today;

      const matchesAllStates =
        !stateFilter || stateFilter === TASK_FILTER_STATE.ALL;

      if (!nameFilter && matchesAllStates && todayFilter === undefined) {
        return {
          successed: true,
          data: { tasks: allTasks },
        };
      }

      const today = new Date();

      const tasks = allTasks.filter((task) => {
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

      return {
        successed: true,
        data: { tasks },
      };
    } catch (error) {
      return {
        successed: false,
        data: { tasks: [] },
        error: error instanceof Error ? error.message : String(error),
      };
    }
  }
}
