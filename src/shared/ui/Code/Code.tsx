import classNames from "classnames";

import type { CodeProps } from "./Code.types";

import styles from "./Code.module.css";

export function Code({ className, ...props }: CodeProps) {
  return <code className={classNames(styles.code, className)} {...props} />;
}
