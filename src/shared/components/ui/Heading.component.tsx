import type React from "react";
import type { TextProps } from "../../types/ui";

const Heading1: React.FC<TextProps> = ({ title, children, className }) => {
  return <h1 className={`${className}`}>{title ?? children}</h1>;
};

const Heading2: React.FC<TextProps> = ({ title, children, className }) => {
  return <h2 className={`${className}`}>{title ?? children}</h2>;
};

const Heading3: React.FC<TextProps> = ({ title, children, className }) => {
  return <h3 className={`${className}`}>{title ?? children}</h3>;
};

export { Heading1, Heading2, Heading3 };
