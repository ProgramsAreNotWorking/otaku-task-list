import Task from "./task";

export default interface TaskFormModel {
  initialValues: Task;
  validate(value: Task): TaskFormValidation | undefined;
  submit(value: Task): Promise<Task[]>;
  reset(value: Task): Promise<Task[]>;
}

export interface TaskFormValidation {
  name: string;
  description: string;
  date: string;
  time: string;
  state: string;
}
