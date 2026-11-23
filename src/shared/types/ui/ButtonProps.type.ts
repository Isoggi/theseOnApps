// import type { ClassProps } from "../";
// import type { FunctionProps } from "../";

type ButtonProps = React.ComponentPropsWithoutRef<"button"> & {
  variant?:
    | "primary"
    | "secondary"
    | "success"
    | "warning"
    | "danger"
    | "info"
    | "outline"
    | "ghost";
  isLoading?: boolean;
};

export type { ButtonProps };
