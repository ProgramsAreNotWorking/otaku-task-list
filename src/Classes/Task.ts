import { colors } from "../customTypes/colors";
import { task } from "../customTypes/task";

export default class Task {
  name: string;
  date: Date;
  description: string;
  finished: boolean;
  color: colors;
  ID: number;

  constructor(task: task) {
    this.name = task.name;
    this.date = task.date;
    this.description = task.description;
    this.finished = task.finished;
    this.color = task.color || "#38A3DF";
    this.ID = task.ID;
  }
}
