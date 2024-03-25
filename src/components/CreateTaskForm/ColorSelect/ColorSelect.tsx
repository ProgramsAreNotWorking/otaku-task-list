import { useState } from "react";
import { colors } from "../../../customTypes/colors";
import Button from "../../../utils/Button/Button";
import styles from "./ColorSelect.module.css";

export default function ColorSelect(props: colorSelectProps) {
  const [color, setColor] = useState<colors>("#38A3DF");

  const onClick = (color: colors) => {
    setColor(color);
    props.onChange(color);
    return;
  };

  return (
    <div className={props.className + " " + styles.container}>
      <label>{props.label}</label>
      <div className={styles.colorContainer}>
        {" "}
        {props.colors.map((c) => (
          <Button
            className={styles.color}
            shape="circle"
            onClick={() => onClick(c)}
            ownColor={c}
            key={c + new Date().getMilliseconds()}
          >
            {c === color ? <div className={styles.colorSelected}></div> : <></>}
          </Button>
        ))}
      </div>
    </div>
  );
}

interface colorSelectProps {
  className: string;
  label: string;
  colors: colors[];
  onChange: (e: any) => void;
}

ColorSelect.defaultProps = {
  className: "",
};
