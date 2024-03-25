import { useContext } from "react";
import { task } from "../../customTypes/task";
import Task from "../Task/Task";
import styles from "./Tasklist.module.css";
import { FilterContext } from "../../contexts/filterContext";

export default function Tasklist(props: tasklistProps) {
  const [filterValue] = useContext(FilterContext);

  switch (filterValue) {
    case "All":
      return (
        <div className={styles.tasklist}>
          {props.tasks.map((e) => (
            <Task
              name={e.name}
              date={e.date}
              finished={e.finished}
              color={e.color}
              description={e.description}
              ID={e.ID}
              key={e.ID}
            />
          ))}
        </div>
      );

    case "ToDo":
      return (
        <div className={styles.tasklist}>
          {props.tasks.map((e) =>
            !e.finished ? (
              <Task
                name={e.name}
                date={e.date}
                finished={e.finished}
                color={e.color}
                description={e.description}
                ID={e.ID}
                key={e.ID}
              />
            ) : (
              <></>
            )
          )}
        </div>
      );

    case "Finished":
      return (
        <div className={styles.tasklist}>
          {props.tasks.map((e) =>
            e.finished ? (
              <Task
                name={e.name}
                date={e.date}
                finished={e.finished}
                description={e.description}
                color={e.color}
                ID={e.ID}
                key={e.ID}
              />
            ) : (
              <></>
            )
          )}
        </div>
      );

    case "Today":
      return (
        <div className={styles.tasklist}>
          {props.tasks.map((e) =>
            e.date.getDate() === new Date().getDate() ? (
              <Task
                name={e.name}
                date={e.date}
                finished={e.finished}
                description={e.description}
                color={e.color}
                ID={e.ID}
                key={e.ID}
              />
            ) : (
              <></>
            )
          )}
        </div>
      );
  }
}

interface tasklistProps {
  tasks: task[];
}
