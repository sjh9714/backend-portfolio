import type { Project } from "../types";
import { concertBooking } from "./concert-booking";
import { eta } from "./eta";
import { finmate } from "./finmate";
import { realtimeChat } from "./realtime-chat";

/**
 * 홈 프로젝트 노출 순서:
 * 제품 스토리와 화면 임팩트가 강한 팀 프로젝트 2개(FinMate · My ETA)를 먼저 배치하고,
 * 동시성 · 분산 시스템 깊이를 보여 주는 개인 프로젝트 2개(Concert Booking · Realtime Chat)로 이어간다.
 */
export const projects: Project[] = [
  finmate,
  eta,
  concertBooking,
  realtimeChat,
];

export const visibleProjects: Project[] = projects.filter((p) => !p.hidden);

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
