import Database from "../../interfaces/database";
import { IDBPDatabase, openDB } from "idb";
import Task from "../../interfaces/task";
import { finished } from "node:stream";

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

  creacteTask() {
    this.dbNotInitializedError();
    let r: Task[] = [];
    return r;
  }

  deleteTask() {
    let r: Task[] = [];
    return r;
  }

  updateTask() {
    let r: Task[] = [];
    return r;
  }

  retriveOneTask() {
    return {
      id: 1,
      name: "cat",
      date: new Date(),
      description: "hi",
      finished: true,
    };
  }

  private dbNotInitializedError() {
    if (!this.dbInitialized)
      throw console.error("The database hasn't been initialized");
  }
}
