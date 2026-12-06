import { useState } from "react";
import type { ButtonProps } from "../../types/ui";
import { Spinner } from "./";

const Button = ({
  variant = "primary",
  disabled,
  children,
  isLoading = false,
  className = "",
  ...props
}: ButtonProps) => {
  return (
    <button
      className={`btn btn-${variant} ${className}`}
      disabled={disabled || isLoading}
      {...props}
    >
      {isLoading ? <Spinner /> : children}
    </button>
  );
};

const ToggleButton = ({
  initialState,
  states,
  stateFns,
  variant,
  ...props
}: ButtonProps & {
  initialState?: string;
  states: string[];
  stateFns?: (() => unknown)[];
}) => {
  let initialIdx = 0;
  if (initialState) {
    initialIdx = states.findIndex((states) => states === initialState);
  }
  const [stateIdx, setStateIdx] = useState(initialIdx);

  let fnReturn: unknown;

  const handleToggle = () => {
    const nextStateIdx = (stateIdx + 1) % states.length;
    setStateIdx(nextStateIdx);
    if (stateFns) {
      const stateFn = stateFns.find((fn) => fn.name === states[nextStateIdx]);
      if (stateFn) fnReturn = stateFn();
    }
  };

  return (
    <button
      className={`btn ${variant ? "btn-" + variant : "btn-ghost"} ${states[stateIdx]}`}
      onClick={handleToggle}
      {...props}
    ></button>
  );
};

export { Button, ToggleButton };
