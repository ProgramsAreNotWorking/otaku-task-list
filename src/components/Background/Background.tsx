import background from "../../img/background.svg";
import styles from "./Background.module.css";

export default function Background() {
  return (
    <div className={styles.container} aria-hidden="true">
      <img
        title="Background_Image"
        className={styles.background_image}
        src={background}
        alt=""
        draggable={false}
      />
    </div>
  );
}
