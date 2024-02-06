import background from "../../img/imagen1.jpg";
import styles from "./Background.module.css";

export default function Background() {
  return (
    <div className={styles.container}>
      <img title="Background_Image" className={styles.background_image} src={background}></img>
    </div>
  );
}
