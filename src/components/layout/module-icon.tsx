import {
  BookOpen,
  CalendarDays,
  ClipboardCheck,
  Clock,
  GraduationCap,
  IdCard,
  Megaphone,
  Sun,
  Users,
  Wallet,
  type LucideIcon,
} from "lucide-react";
import type { CampusModule } from "@/lib/constants/modules";

const ICON_MAP: Record<CampusModule["iconName"], LucideIcon> = {
  "book-open": BookOpen,
  "clipboard-check": ClipboardCheck,
  "id-card": IdCard,
  wallet: Wallet,
  megaphone: Megaphone,
  "calendar-days": CalendarDays,
  users: Users,
  sun: Sun,
  "graduation-cap": GraduationCap,
  clock: Clock,
};

export function ModuleIcon({
  name,
  className,
}: {
  name: CampusModule["iconName"];
  className?: string;
}) {
  const Icon = ICON_MAP[name];
  return <Icon className={className} aria-hidden="true" />;
}
