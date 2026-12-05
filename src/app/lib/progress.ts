export type MissionProgress = {
  completed: boolean;
  score: number;
  totalQuestions: number;
  completedAt: string | null;
};

export type StudentProgress = {
  totalScore: number;
  completedMissions: number[];
  missions: Record<number, MissionProgress>;
};

const STORAGE_KEY = "sevomshow_student_progress";

export const initialProgress: StudentProgress = {
  totalScore: 0,
  completedMissions: [],
  missions: {},
};

export function getProgress(): StudentProgress {
  if (typeof window === "undefined") {
    return initialProgress;
  }

  try {
    const saved = localStorage.getItem(STORAGE_KEY);

    if (!saved) return initialProgress;

    return JSON.parse(saved) as StudentProgress;
  } catch {
    return initialProgress;
  }
}

export function saveMissionProgress(
  missionId: number,
  score: number,
  totalQuestions: number
): StudentProgress {
  const previous = getProgress();

  const oldMission = previous.missions[missionId];

  // جلوگیری از ثبت چندباره امتیاز یک مأموریت
  const adjustedScore =
    oldMission?.completed
      ? previous.totalScore - oldMission.score + Math.max(oldMission.score, score)
      : previous.totalScore + score;

  const bestScore = Math.max(oldMission?.score ?? 0, score);

  const updated: StudentProgress = {
    totalScore: adjustedScore,
    completedMissions: previous.completedMissions.includes(missionId)
      ? previous.completedMissions
      : [...previous.completedMissions, missionId],
    missions: {
      ...previous.missions,
      [missionId]: {
        completed: true,
        score: bestScore,
        totalQuestions,
        completedAt: new Date().toISOString(),
      },
    },
  };

  localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));

  return updated;
}

export function resetProgress(): void {
  if (typeof window !== "undefined") {
    localStorage.removeItem(STORAGE_KEY);
  }
}