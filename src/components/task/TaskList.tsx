import Task from "./Task";
import { taskDTO } from "./task.model";

export default function TaskList(props:taskListProps) {
    return(
        <div>
            {props.taskList.map((task) => <Task task={task}></Task> )}
        </div>
    )
}

interface taskListProps {
    taskList:taskDTO[]
}