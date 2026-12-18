import classNames from "classnames";

import type { IconProps } from "./Icon.types";

import styles from "./Icon.module.css";

export function Icon({ icon: Svg, className, ...props }: IconProps) {
  return <Svg className={classNames(styles.icon, className)} {...props} />;
}
