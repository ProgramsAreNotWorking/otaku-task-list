import { months } from "../../constants/DateConstants";
import styles from "./currentDate.module.css";

export default function CurrentDate() {
  let date = new Date();
  let getTime = date.getHours() + ":" + date.getMinutes();

  return (
    <div className={styles.container}>
      <p>{date.getDate()}</p>
      <p>{months[date.getMonth()]}</p>
      <p>{date.getFullYear()}</p>
      <p>{getTime}</p>
    </div>
  );
}
