import classNames from "classnames";
import { Link as RouterLink } from "react-router";

import type { LinkProps } from "./Link.types";

import styles from "./Link.module.css";

export function Link({ className, ...props }: LinkProps) {
  return (
    <RouterLink className={classNames(styles.link, className)} {...props} />
  );
}
