export default interface Task {
  name: string;
  date: Date;
  state: string;
  description: string;
  id?: number;
}

export const TASK_STATE = {
  FINISHED: "FINISHED",
  TODO: "TODO",
};

export const TASK_FILTER_STATE = {
  ALL: "ALL",
  FINISHED: TASK_STATE.FINISHED,
  TODO: TASK_STATE.TODO,
};
