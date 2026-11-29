import type React from "react";
import type { ClassProps } from "../";

type TextProps = ClassProps & {
  title?: string;
  children?: React.ReactNode;
};

export type { TextProps };
