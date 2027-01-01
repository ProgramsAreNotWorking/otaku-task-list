import React from "react";
import "./Button.css";

export default function Button(props: buttonProps) {
  if (props.ownColor)
    return (
      <div className={props.className}>
        <button
          type={props.type}
          className={`button ${props.shape} ${props.color} ${props.size}`}
          style={{ backgroundColor: props.ownColor }}
          onClick={props.onClick}
        >
          {props.children}
        </button>
      </div>
    );

  //else do this
  return (
    <div className={props.className}>
      <button
        type={props.type}
        className={`button ${props.shape} ${props.size} ${props.color}`}
        onClick={props.onClick}
      >
        {props.children}
      </button>
    </div>
  );
}

interface buttonProps {
  className?: string;
  type: "button" | "submit" | "reset" | undefined;
  children?: React.ReactNode;
  onClick?: React.MouseEventHandler<HTMLButtonElement> | undefined;
  shape?: "circle" | "rectangle" | "border";
  color?: "danger" | "primary" | "white";
  size: "sm" | "md" | "lg";
  ownColor?: string;
}

Button.defaultProps = {
  className: "",
  type: "button",
  children: "",
  shape: "rectangle",
  color: "primary",
  size: "md",
  onClick: () => {},
};
