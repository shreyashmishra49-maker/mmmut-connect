import type { UserRole } from "@/lib/auth/roles";

export interface CampusModule {
  id: string;
  title: string;
  href: string;
  description: string;
  phase: string;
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
 * Registry of planned MMMUT Connect modules (structural metadata only).
 */
export const CAMPUS_MODULES: readonly CampusModule[] = [
  {
    id: "resources",
    title: "Academic Resources & Notes",
    href: "/dashboard#resources",
    description: "Branch and semester-wise notes, syllabi, and study files.",
    phase: "Phase 3",
    roles: ["student", "faculty", "admin"],
    iconName: "book-open",
  },
  {
    id: "attendance",
    title: "Attendance Tracker",
    href: "/dashboard#attendance",
    description: "Session marking for faculty and percentage tracking for students.",
    phase: "Phase 3",
    roles: ["student", "faculty", "admin"],
    iconName: "clipboard-check",
  },
  {
    id: "id-card",
    title: "Digital Student ID",
    href: "/dashboard#id-card",
    description: "Digital identity card with revocable QR verification token.",
    phase: "Phase 4",
    roles: ["student", "faculty", "admin"],
    iconName: "id-card",
  },
  {
    id: "fees",
    title: "Fee Dashboard",
    href: "/dashboard#fees",
    description: "Fee ledger, payment statuses, and private receipt storage.",
    phase: "Phase 4",
    roles: ["student", "admin"],
    iconName: "wallet",
  },
  {
    id: "notices",
    title: "Notice Board",
    href: "/dashboard#notices",
    description: "Targeted university, department, and course announcements.",
    phase: "Phase 2",
    roles: ["student", "faculty", "admin"],
    iconName: "megaphone",
  },
  {
    id: "calendar",
    title: "Student Calendar",
    href: "/dashboard#calendar",
    description: "Unified view of notices, exams, holidays, and personal events.",
    phase: "Phase 2",
    roles: ["student", "faculty", "admin"],
    iconName: "calendar-days",
  },
  {
    id: "clubs",
    title: "Clubs & Events",
    href: "/dashboard#clubs",
    description: "Campus society directory, event discovery, and registrations.",
    phase: "Phase 5",
    roles: ["student", "faculty", "admin"],
    iconName: "users",
  },
  {
    id: "holidays",
    title: "Holidays",
    href: "/dashboard#holidays",
    description: "Official academic holiday schedule managed by administrators.",
    phase: "Phase 2",
    roles: ["student", "faculty", "admin"],
    iconName: "sun",
  },
  {
    id: "exams",
    title: "Examination Portal",
    href: "/dashboard#exams",
    description: "Exam schedules, mark entry workflows, and published results.",
    phase: "Phase 5",
    roles: ["student", "faculty", "admin"],
    iconName: "graduation-cap",
  },
  {
    id: "timetable",
    title: "Branch-wise Timetable",
    href: "/dashboard#timetable",
    description: "Weekly class schedules organized by branch, term, and section.",
    phase: "Phase 2",
    roles: ["student", "faculty", "admin"],
    iconName: "clock",
  },
] as const;
