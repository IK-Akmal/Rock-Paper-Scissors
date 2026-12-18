import type { ComponentProps } from "react";

export interface HeadingProps extends ComponentProps<"h1"> {
  as?: "h1" | "h2" | "h3" | "h4" | "h5";
}
