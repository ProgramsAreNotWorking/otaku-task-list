import React from "react";

export default function TextArea(props: textAreaProps) {
  return (
    <div>
      <div>
        <label htmlFor={props.id}>{props.label}</label>
        {props.onError}
      </div>
      <textarea
        name={props.id}
        id={props.id}
        placeholder="Task Name"
        onChange={props.onChange}
        onBlur={props.onBlur}
        value={props.value}
      ></textarea>
    </div>
  );
}

interface textAreaProps {
  id: string;
  label: string;
  placeholder: string;
  onError: JSX.Element;
  onChange: React.ChangeEventHandler<HTMLTextAreaElement>;
  onBlur: React.ChangeEventHandler<HTMLTextAreaElement>;
  value: string | number | undefined | readonly string[];
}
