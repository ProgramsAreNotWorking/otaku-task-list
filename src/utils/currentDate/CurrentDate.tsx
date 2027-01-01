import { useEffect, useState } from "react";
import { months } from "../../constants/DateConstants";
import styles from "./currentDate.module.css";

export default function CurrentDate() {
  const [date, setDate] = useState(new Date());
  let getTime = date.getHours() + ":" + date.getMinutes();

  useEffect(() => {
    setInterval(() => setDate(new Date()), 1000);
  }, []);

  return (
    <div className={styles.container}>
      <p>{date.getDate()}</p>
      <p>{months[date.getMonth()]}</p>
      <p>{date.getFullYear()}</p>
      <p>{getTime}</p>
    </div>
  );
}
