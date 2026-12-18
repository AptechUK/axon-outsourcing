import {
  BookOpen,
  Briefcase,
  Building2,
  Calculator,
  FileSpreadsheet,
  Landmark,
  Receipt,
  ShieldCheck,
  UserCheck,
  Users,
} from "lucide-react";
import type { ServiceItem } from "@/types";

const ICON_MAP = {
  Calculator,
  BookOpen,
  Landmark,
  Users,
  Receipt,
  FileSpreadsheet,
  Building2,
  UserCheck,
  ShieldCheck,
  Briefcase,
} as const;

export function ServiceIcon({
  name,
  className = "h-5 w-5",
}: {
  name: ServiceItem["iconName"];
  className?: string;
}) {
  const Icon = ICON_MAP[name];
  return <Icon className={className} strokeWidth={1.75} aria-hidden="true" />;
}
