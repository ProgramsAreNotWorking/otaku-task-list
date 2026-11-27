export default interface Task {
  name: string;
  date: Date;
  description: string;
  finished: boolean;
  id?: number;
}
