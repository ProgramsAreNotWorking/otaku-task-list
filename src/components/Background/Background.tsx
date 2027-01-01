import { useEffect, useState } from "react";
import default_background from "../../img/background.svg";
import styles from "./Background.module.css";

export default function Background({ background }: BackgroundProps) {
  return (
    <div className={styles.container} aria-hidden="true">
      <img
        title="Background_Image"
        className={styles.background_image}
        src={background || default_background}
        alt=""
        draggable={false}
      />
    </div>
  );
}

interface BackgroundProps {
  background?: string;
}
