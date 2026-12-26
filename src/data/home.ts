import type { LearningLesson } from "@/types/learning";

export const homeProgress = {
  xpToday: 15,
  dailyGoalXp: 20,
  streakDays: 12,
};

type TodayPlanItem = {
  id: string;
  kind: "lesson" | "conversation" | "vocabulary";
  title: string;
  subtitle: string;
  isComplete: boolean;
};

export function createTodayPlan(lesson: LearningLesson): TodayPlanItem[] {
  return [
    {
      id: `${lesson.id}-lesson`,
      kind: "lesson",
      title: "Lesson",
      subtitle: lesson.title,
      isComplete: true,
    },
    {
      id: `${lesson.id}-conversation`,
      kind: "conversation",
      title: "AI Conversation",
      subtitle: lesson.aiTeacherPrompt.scenario,
      isComplete: false,
    },
    {
      id: `${lesson.id}-vocabulary`,
      kind: "vocabulary",
      title: "New words",
      subtitle: `${lesson.vocabulary.length} words`,
      isComplete: false,
    },
  ];
}