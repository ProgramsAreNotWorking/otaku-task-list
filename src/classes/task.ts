import { task } from "../customtypes/customTypeTask";
import randomNumber from "../scripts/randomNumber";

export default class Task {
    name: string;
    description: string;
    date: string;
    finished: boolean;
    id: number;

    constructor(name: string, description:string,date:string, finished:boolean) {
        this.name = name;
        this.description = description;
        this.date = date;
        this.finished = finished;
        this.id = randomNumber()
    }
}