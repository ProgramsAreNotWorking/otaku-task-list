import Task, { TASKSTATE } from "../../interfaces/task";
import TaskFormModel, { TaskFormValidation } from "../../interfaces/taskform";
import taskStore from "../../services/taskManager/taskStore";

export class EditTaskFormModel implements TaskFormModel {
  readonly initialValues: Task = {
    name: "",
    description: "",
    date: new Date(),
    state: "",
  };

  constructor(task: Task) {
    this.initialValues = task;
  }

  validate(value: Task) {
    const errors: TaskFormValidation = {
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
    if (errors.state) return errors;
  }

  async submit(value: Task): Promise<Task[]> {
    return await taskStore.updateTask(value);
  }

  async reset(value: Task): Promise<Task[]> {
    if (value.id) return await taskStore.deleteTask(value.id);
    return [];
  }
}
