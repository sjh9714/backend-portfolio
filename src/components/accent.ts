import type { ProjectAccent } from "@/content/types";

export interface AccentTheme {
  text: string;
  badgeBg: string;
  badgeText: string;
  stageBg: string;
  stageBorder: string;
  barBg: string;
  barSoft: string;
  ring: string;
  tabActiveBg: string;
  tabActiveText: string;
}

export const ACCENT_THEMES: Record<ProjectAccent, AccentTheme> = {
  emerald: {
    text: "text-emerald-700",
    badgeBg: "bg-emerald-50",
    badgeText: "text-emerald-800",
    stageBg: "bg-[#ECFDF5]",
    stageBorder: "border-emerald-200/70",
    barBg: "bg-emerald-600",
    barSoft: "bg-emerald-100",
    ring: "ring-emerald-600/20",
    tabActiveBg: "bg-emerald-700",
    tabActiveText: "text-white",
  },
  blue: {
    text: "text-blue-700",
    badgeBg: "bg-blue-50",
    badgeText: "text-blue-800",
    stageBg: "bg-[#EFF6FF]",
    stageBorder: "border-blue-200/70",
    barBg: "bg-blue-600",
    barSoft: "bg-blue-100",
    ring: "ring-blue-600/20",
    tabActiveBg: "bg-blue-700",
    tabActiveText: "text-white",
  },
  indigo: {
    text: "text-indigo-700",
    badgeBg: "bg-indigo-50",
    badgeText: "text-indigo-800",
    stageBg: "bg-[#EEF2FF]",
    stageBorder: "border-indigo-200/70",
    barBg: "bg-indigo-600",
    barSoft: "bg-indigo-100",
    ring: "ring-indigo-600/20",
    tabActiveBg: "bg-indigo-700",
    tabActiveText: "text-white",
  },
  teal: {
    text: "text-teal-700",
    badgeBg: "bg-teal-50",
    badgeText: "text-teal-800",
    stageBg: "bg-[#F0FDFA]",
    stageBorder: "border-teal-200/70",
    barBg: "bg-teal-600",
    barSoft: "bg-teal-100",
    ring: "ring-teal-600/20",
    tabActiveBg: "bg-teal-700",
    tabActiveText: "text-white",
  },
  slate: {
    text: "text-slate-700",
    badgeBg: "bg-slate-100",
    badgeText: "text-slate-800",
    stageBg: "bg-slate-50",
    stageBorder: "border-slate-200",
    barBg: "bg-slate-700",
    barSoft: "bg-slate-200",
    ring: "ring-slate-600/20",
    tabActiveBg: "bg-slate-800",
    tabActiveText: "text-white",
  },
};
