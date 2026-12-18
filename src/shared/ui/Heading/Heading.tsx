import classNames from "classnames";

import type { HeadingProps } from "./Heading.types";

import styles from "./Heading.module.css";

export function Heading({ as: Tag = "h1", className, ...props }: HeadingProps) {
  return <Tag className={classNames(styles.heading, className)} {...props} />;
}
