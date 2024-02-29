import { useState } from "react";
import styles from "./Select.module.css";
import { filter } from "../../customTypes/filter";
import DirectionArrowSVG from "../SVG/DownArrowSVG";
import { colors } from "../../customTypes/colors";
import Option from "./option/Option";

export default function Select(props: selectProps) {
  const [optionsExpanded, setOptionsExpanded] = useState(false);
  const [optionSelected, setOptionSelected] = useState(props.options[0]);

  const onClick = (e:colors|filter) => {
    setOptionSelected(e);
    props.onChange(e);
    setOptionsExpanded(false);
  }

  return (
    <div className={styles.container + " " + props.className}>
      <button
        className={styles.expander}
        type="button"
        onClick={() => setOptionsExpanded(!optionsExpanded)}
        name="expander"
      >
        {optionSelected}

        <DirectionArrowSVG
          expanded={optionsExpanded}
          className={styles.arrow}
        />
      </button>
      {optionsExpanded ? (
        <div className={styles.options_container}>
          <div className={styles.separator}></div>
          {props.options.map((e) => (
            <Option name={e} onClick={() => onClick(e)}>{e}</Option>
          ))}
        </div>
      ) : (
        <div></div>
      )}
    </div>
  );
}

// type selectType = colors | filter;

interface selectProps {
  className: string;
  options: colors[]|filter[];
  onChange:(e:any) => void
}

Select.defaultProps = {
  className: "",
  onChange:() => {}
};
