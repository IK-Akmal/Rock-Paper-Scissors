import classNames from "classnames";

import type { ParagraphProps } from "./Paragraph.types";

import styles from "./Paragraph.module.css";

export function Paragraph({ className, ...props }: ParagraphProps) {
  return <p className={classNames(styles.paragraph, className)} {...props} />;
}
