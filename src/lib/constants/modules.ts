import type { UserRole } from "@/lib/auth/roles";

export interface CampusModule {
  id: string;
  title: string;
  href: string;
  description: string;
  phase: string;
  status: "ready" | "planned";
  roles: readonly UserRole[];
  iconName:
    | "book-open"
    | "clipboard-check"
    | "id-card"
    | "wallet"
    | "megaphone"
    | "calendar-days"
    | "users"
    | "sun"
    | "graduation-cap"
    | "clock";
}

/**
 * Registry of MMMUT Connect modules (structural metadata only).
 */
export const CAMPUS_MODULES: readonly CampusModule[] = [
  {
    id: "notices",
    title: "Notice Board",
    href: "/notices",
    description: "Targeted university, department, and course announcements.",
    phase: "Phase 2",
    status: "ready",
    roles: ["student", "faculty", "admin"],
    iconName: "megaphone",
  },
  {
    id: "holidays",
    title: "Holidays",
    href: "/holidays",
    description: "Official academic holiday schedule managed by administrators.",
    phase: "Phase 2",
    status: "ready",
    roles: ["student", "faculty", "admin"],
    iconName: "sun",
  },
  {
    id: "timetable",
    title: "Branch-wise Timetable",
    href: "/timetable",
    description: "Weekly class schedules organized by branch, term, and section.",
    phase: "Phase 2",
    status: "ready",
    roles: ["student", "faculty", "admin"],
    iconName: "clock",
  },
  {
    id: "calendar",
    title: "Student Calendar",
    href: "/calendar",
    description: "Unified view of campus events, holidays, and personal plans.",
    phase: "Phase 2",
    status: "ready",
    roles: ["student", "faculty", "admin"],
    iconName: "calendar-days",
  },
  {
    id: "resources",
    title: "Academic Resources & Notes",
    href: "/dashboard#resources",
    description: "Branch and semester-wise notes, syllabi, and study files.",
    phase: "Phase 3",
    status: "planned",
    roles: ["student", "faculty", "admin"],
    iconName: "book-open",
  },
  {
    id: "attendance",
    title: "Attendance Tracker",
    href: "/dashboard#attendance",
    description: "Session marking for faculty and percentage tracking for students.",
    phase: "Phase 3",
    status: "planned",
    roles: ["student", "faculty", "admin"],
    iconName: "clipboard-check",
  },
  {
    id: "id-card",
    title: "Digital Student ID",
    href: "/dashboard#id-card",
    description: "Digital identity card with revocable QR verification token.",
    phase: "Phase 4",
    status: "planned",
    roles: ["student", "faculty", "admin"],
    iconName: "id-card",
  },
  {
    id: "fees",
    title: "Fee Dashboard",
    href: "/dashboard#fees",
    description: "Fee ledger, payment statuses, and private receipt storage.",
    phase: "Phase 4",
    status: "planned",
    roles: ["student", "admin"],
    iconName: "wallet",
  },
  {
    id: "clubs",
    title: "Clubs & Events",
    href: "/dashboard#clubs",
    description: "Campus society directory, event discovery, and registrations.",
    phase: "Phase 5",
    status: "planned",
    roles: ["student", "faculty", "admin"],
    iconName: "users",
  },
  {
    id: "exams",
    title: "Examination Portal",
    href: "/dashboard#exams",
    description: "Exam schedules, mark entry workflows, and published results.",
    phase: "Phase 5",
    status: "planned",
    roles: ["student", "faculty", "admin"],
    iconName: "graduation-cap",
  },
] as const;
