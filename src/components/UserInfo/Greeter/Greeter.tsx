import CurrentDate from "../../../utils/currentDate/CurrentDate";
import styles from "./Greeter.module.css"

export default function Greeter() {
  return (
    <div className={styles.greeter}>
      <p>Hello, user</p>
      <CurrentDate></CurrentDate>
    </div>
  );
}
