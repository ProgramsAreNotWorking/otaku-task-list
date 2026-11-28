import { TASK_STATE } from "../../interfaces/task";
import { IndexDB } from "./indexDB";
import "fake-indexeddb/auto";

let indexDB = new IndexDB();

describe("tasks retriving", () => {
  const task1 = {
    name: "sex",
    date: new Date(),
    state: TASK_STATE.TODO,
    description: "free 6 4 every1",
  };

  test("saves task successfully", async () => {
    const result = await indexDB.createTask(task1);

    expect(result.data.taskId).toBeDefined();
  });
});

describe("tasks updating", () => {
  test("saves", () => {});
});
