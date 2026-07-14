/** "D-3", "D-DAY", "마감"(지남) 같은 짧은 배지 문구로 변환한다. */
export function formatDeadline(deadline: string): string {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const target = new Date(`${deadline}T00:00:00`);

  const diffDays = Math.round((target.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
  if (diffDays === 0) return "D-DAY";
  if (diffDays > 0) return `D-${diffDays}`;
  return "마감";
}

export type DeadlineStatus = "expired" | "today" | "upcoming";

export function getDeadlineStatus(deadlineLabel: string): DeadlineStatus {
  if (deadlineLabel === "마감") return "expired";
  if (deadlineLabel === "D-DAY") return "today";
  return "upcoming";
}

export const DEADLINE_STATUS_STYLE: Record<DeadlineStatus, string> = {
  expired: "bg-gray-100 text-gray-400",
  today: "bg-red-50 text-red-500",
  upcoming: "bg-lime-50 text-lime-600",
};
