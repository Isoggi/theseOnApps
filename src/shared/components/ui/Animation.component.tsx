import type React from "react";
import type { ClassProps } from "../../types";

const Spinner: React.FC<ClassProps> = ({ className }) => {
  return (
    <svg
      className={`mr-3 size-5 animate-spin ${className}`}
      viewBox="0 0 24 24"
    ></svg>
  );
};

const Pulse: React.FC<ClassProps> = ({ className }) => {
  return <div className={`${className}`}></div>;
};

export { Spinner, Pulse };
