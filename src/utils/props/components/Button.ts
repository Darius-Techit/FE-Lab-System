import { ReactNode } from "react";

export type ButtonProps = {
  label: string | ReactNode;
  type: "submit" | "reset" | "button";
  className: string;
  onClick?: () => void;
  imgSrc?: string;
  disable?: boolean;
};
