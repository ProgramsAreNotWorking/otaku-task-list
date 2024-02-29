import "./Button.css";

export default function Button(props: buttonProps) {
  if (props.ownColor)
    return (
      <div className={props.className}>
        <button
          type="button"
          className={`button ${props.shape} ${props.className}`}
          style={{ backgroundColor: props.ownColor }}
          onClick={props.onClick}
        >
          {props.children}
        </button>
      </div>
    );

  //else do it
  return (
    <div className={props.className}>
      <button
        type="button"
        className={`button ${props.shape} ${props.color}`}
        onClick={props.onClick}
      >
        {props.children}
      </button>
    </div>
  );
}

interface buttonProps {
  className?: string;
  children?: string;
  onClick?:React.MouseEventHandler<HTMLButtonElement> | undefined
  shape?: "circle" | "rectangle" | "border";
  color?: "danger" | "primary" | "white";
  ownColor?: string;
}

Button.defaultProps = {
  className: "",
  children:"",
  shape: "rectangle",
  color: "primary",
  onClick:()=>{},
};
