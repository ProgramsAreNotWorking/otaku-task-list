import { filter } from "../customTypes/filter";
import { task } from "../customTypes/task";

export function getTaskData(task:task) {
    let data:filter[] = [];

    if(task.date.getDate() === new Date().getDate()){
        data.push("Today")
    }
    if(task.finished){
        data.push("Finished");
    } else {
        data.push("ToDo")
    }

    return data;
}