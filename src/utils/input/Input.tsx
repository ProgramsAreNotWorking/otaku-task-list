import { ReactNode } from "react";

export default function Input(props: inputProps) {
  return (
    <div className={props.className}>
      <label htmlFor={props.id}>{props.label}</label>
      <p>{props.onError}</p>
      <input
        type={props.type}
        id={props.id}
        name={props.id}
        placeholder={props.placeholder}
        onChange={props.onChange}
        onBlur={props.onBlur}
        value={props.value}
      />
    </div>
  );
}
interface inputProps {
  className?: string;
  type: React.HTMLInputTypeAttribute;
  id: string;
  label: string;
  placeholder?: string;
  onError?: ReactNode;
  onChange: React.ChangeEventHandler<HTMLInputElement>;
  onBlur: React.FocusEventHandler<HTMLInputElement>;
  value: string | undefined | number | readonly string[];
}
