import Database, { RetriveTasksFilter } from "../../interfaces/database";
import { IDBPDatabase, openDB } from "idb";
import Task, { TASKFILTERSTATE, TASKSTATE } from "../../interfaces/task";

class IndexDB implements Database {
  db: IDBPDatabase<unknown> | null = null;
  dbInitialized = false;

  constructor() {
    openDB("taskList", 1, {
      upgrade(db) {
        const store = db.createObjectStore("task", {
          keyPath: "id",
          autoIncrement: true,
        });
      },
    }).then((result) => {
      this.db = result;
      this.dbInitialized = true;
    });
  }

  async createTask(task: Task) {
    if (!this.dbInitialized || this.db === null) {
      this.dbNotInitializedError();
      return [];
    }

    await this.db.add("task", task);
    return await this.retriveManyTask({});
  }

  async deleteTask(taskId: number) {
    if (!this.dbInitialized || this.db === null) {
      this.dbNotInitializedError();
      return [];
    }

    await this.db.delete("task", taskId);
    return await this.retriveManyTask({});
  }

  async updateTask(task: Task) {
    if (!this.dbInitialized || this.db === null) {
      this.dbNotInitializedError();
      return [];
    }

    if (task.id === undefined) {
      throw console.error("task must have a valid id");
    }

    await this.db.put("task", task);
    return await this.retriveManyTask({});
  }

  async retriveOneTask(taskId: number): Promise<Task | undefined> {
    if (!this.dbInitialized || this.db === null) {
      this.dbNotInitializedError();
      return;
    }

    if (taskId === undefined) {
      throw console.error("task must have a valid id");
    }

    return await this.db.get("task", taskId);
  }

  async retriveManyTask(filter?: RetriveTasksFilter): Promise<Task[]> {
    if (!this.dbInitialized || this.db === null) {
      this.dbNotInitializedError();
      return [];
    }

    const allTasks: Task[] = await this.db.getAll("task");

    const nameFilter = filter?.name?.trim().toLowerCase() ?? "";
    const stateFilter = filter?.state?.trim().toUpperCase() ?? "";
    const todayFilter = filter?.today;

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

  private dbNotInitializedError() {
    if (this.dbInitialized === false)
      throw console.error("The database hasn't been initialized");

    return true;
  }
}
