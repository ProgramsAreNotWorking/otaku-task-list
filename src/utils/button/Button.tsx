import styles from "./button.module.css";

export default function Button(props: createTaskButtonProps) {
  return (
    <button
      className={`${props.className} ${styles.button}`}
      onClick={props.onClick}
      type={props.type}
    >
      {props.children}
    </button>
  );
}
interface createTaskButtonProps {
  type: "button" | "reset" | "submit" | undefined;
  onClick?: () => void;
  children: React.ReactNode;
  className?: string;
}

Button.defaultProps = {
  type: "button",
};
