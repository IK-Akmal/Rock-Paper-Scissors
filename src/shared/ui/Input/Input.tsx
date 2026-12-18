import classNames from "classnames";

import type { InputProps } from "./Input.types";

import styles from "./Input.module.css";

export function Input({ className, ...props }: InputProps) {
  return <input className={classNames(styles.input, className)} {...props} />;
}
