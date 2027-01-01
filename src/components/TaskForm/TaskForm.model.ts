import Task, { TASKSTATE } from "../../interfaces/task";
import taskService from "../../services/taskManager/taskManager";

export class TaskFormModel {
  readonly initialValues: Task = {
    name: "",
    description: "",
    date: new Date(),
    state: "",
  };

  constructor(initialValues: Task | undefined) {
    if (initialValues) this.initialValues = initialValues;
  }

  validate(value: Task) {
    const errors = {
      name: "",
      description: "",
      date: "",
      time: "",
      state: "",
    };

    if (!value.name) {
      errors.name = "Name is required";
    }
    if (!value.description) {
      errors.description = "Description is required";
    }
    if (!value.date) {
      errors.date = "Date is required";
    }
    if (!value.state) {
      errors.state = "State  is somehow required";
    }

    if (errors.date) return errors;
    if (errors.name) return errors;
    if (errors.description) return errors;
    if (errors.time) return errors;
  }
  async submit(value: Task): Promise<Task[]> {
    return await taskService.createTask(value);
  }
}
