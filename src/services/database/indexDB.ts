import { IDBPDatabase, openDB } from "idb";
import Database from "../../interfaces/database";

const DB_NAME = "taskList";
const DB_VERSION = 2;
const TASK_STORE = "task";
const SETTINGS_STORE = "settings";

export class IndexDB implements Database {
  private ready: Promise<IDBPDatabase<unknown>>;

  constructor(private readonly storeName: string) {
    this.ready = openDB(DB_NAME, DB_VERSION, {
      upgrade(db) {
        if (!db.objectStoreNames.contains(TASK_STORE)) {
          db.createObjectStore(TASK_STORE, {
            keyPath: "id",
            autoIncrement: true,
          });
        }

        if (!db.objectStoreNames.contains(SETTINGS_STORE)) {
          db.createObjectStore(SETTINGS_STORE);
        }
      },
    });
  }

  async add(value: unknown, key?: IDBValidKey): Promise<IDBValidKey> {
    const db = await this.ready;
    return key === undefined
      ? await db.add(this.storeName, value)
      : await db.add(this.storeName, value, key);
  }

  async put(value: unknown, key?: IDBValidKey): Promise<IDBValidKey> {
    const db = await this.ready;
    return key === undefined
      ? await db.put(this.storeName, value)
      : await db.put(this.storeName, value, key);
  }

  async putAll(values: unknown[]): Promise<void> {
    const db = await this.ready;
    const tx = db.transaction(this.storeName, "readwrite");
    await Promise.all(values.map((value) => tx.store.put(value)));
    await tx.done;
  }

  async get<T = unknown>(key: IDBValidKey): Promise<T | undefined> {
    const db = await this.ready;
    return (await db.get(this.storeName, key)) as T | undefined;
  }

  async getAll<T = unknown>(): Promise<T[]> {
    const db = await this.ready;
    return (await db.getAll(this.storeName)) as T[];
  }

  async delete(key: IDBValidKey): Promise<void> {
    const db = await this.ready;
    await db.delete(this.storeName, key);
  }

  async clear(): Promise<void> {
    const db = await this.ready;
    await db.clear(this.storeName);
  }

  async count(): Promise<number> {
    const db = await this.ready;
    return await db.count(this.storeName);
  }
}
