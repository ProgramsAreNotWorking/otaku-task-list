export default interface Task {
  name: string;
  date: Date;
  state: string;
  description: string;
  id?: number;
}

export const TASKSTATE = {
  FINISHED: "FINISHED",
  TODO: "TODO",
};

export const TASKFILTERSTATE = {
  ALL: "ALL",
  FINISHED: TASKSTATE.FINISHED,
  TODO: TASKSTATE.TODO,
};
