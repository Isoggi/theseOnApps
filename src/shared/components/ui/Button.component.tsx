import type React from "react";
import type { ButtonProps } from "../../types/ui";
import { Spinner } from "./";

const Button: React.FC<ButtonProps> = ({
  variant = "primary",
  disabled,
  children,
  isLoading = false,
  className = "",
  ...props
}) => {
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

export { Button };
