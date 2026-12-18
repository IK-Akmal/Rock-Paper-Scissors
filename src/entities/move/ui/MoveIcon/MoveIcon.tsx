import {
  Files,
  Flame,
  type LucideIcon,
  Mountain,
  Orbit,
  Scissors,
  Zap,
} from "lucide-react";

import { Icon } from "@/shared/ui/Icon";

import type { MoveIconProps } from "./MoveIcon.types";

const defaultIcons: Record<string, LucideIcon> = {
  Rock: Mountain,
  Paper: Files,
  Scissors,
};
const customIcons = [Orbit, Zap, Flame];

export function MoveIcon({
  id,
  index,
  large = false,
  className,
}: MoveIconProps) {
  const icon = defaultIcons[id] ?? customIcons[index % customIcons.length];
  return large ? (
    <Icon icon={icon} className={className} size={32} />
  ) : (
    <Icon icon={icon} className={className} strokeWidth={1.6} />
  );
}
