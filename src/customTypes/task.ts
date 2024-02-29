import { colors } from "./colors";

type task = {
  name: string;
  date: Date;
  description: string;
  finished: boolean;
  color: colors;
};

export type { task };
