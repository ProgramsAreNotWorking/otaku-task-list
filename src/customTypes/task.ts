
import Task from "../Classes/Task";
import { colors } from "./colors";

type task = {
  name: string;
  date: Date;
  description: string;
  finished: boolean;
  color: colors;
  ID:number
};

export type { task };
