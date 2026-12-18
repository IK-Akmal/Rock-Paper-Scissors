import { useEffect, useEffectEvent } from "react";

import { CircleCheck } from "lucide-react";

import { Icon } from "@/shared/ui/Icon";

import type { ToastProps } from "./Toast.types";

import styles from "./Toast.module.css";

export function Toast({ message, onClose }: ToastProps) {
  const close = useEffectEvent(onClose);

  useEffect(() => {
    const timer = window.setTimeout(() => close(), 3000);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <div className={styles.toast} role="status">
      <Icon icon={CircleCheck} size={20} aria-hidden="true" />
      {message}
    </div>
  );
}
