type FunctionProps = {
  onStart?: () => void;
  onOptional?: () => void;
  onEnd?: () => void;
};

type ComponentFunctionProps = {
  getClassName?: (input: string) => string;
  getIcon?: (input: string) => string;
  getImage?: (input: string) => string;
};

export type { FunctionProps, ComponentFunctionProps };
