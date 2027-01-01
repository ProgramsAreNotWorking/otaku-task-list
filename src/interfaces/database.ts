export default interface Database {
  add(value: unknown, key?: IDBValidKey): Promise<IDBValidKey>;
  put(value: unknown, key?: IDBValidKey): Promise<IDBValidKey>;
  putAll(values: unknown[]): Promise<void>;
  get<T = unknown>(key: IDBValidKey): Promise<T | undefined>;
  getAll<T = unknown>(): Promise<T[]>;
  delete(key: IDBValidKey): Promise<void>;
  clear(): Promise<void>;
  count(): Promise<number>;
}
