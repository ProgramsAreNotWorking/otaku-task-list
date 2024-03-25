import { UUID } from "crypto";
import { colors } from "./colors";

type task = {
  name: string;
  date: Date;
  description: string;
  finished: boolean;
  color: colors;
  ID:UUID
};

export type { task };
