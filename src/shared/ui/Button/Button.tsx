import classNames from "classnames";

import type { ButtonProps } from "./Button.types";

import styles from "./Button.module.css";

export function Button({
  variant = "ghost",
  type = "button",
  className,
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={classNames(styles.button, styles[variant], className)}
      {...props}
    />
  );
}
