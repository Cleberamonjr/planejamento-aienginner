export const PASS_RATIO = 0.9;

export interface QuizQuestion { q: string; options: string[]; correct: number; explain: string }
export interface ModuleShape { id: string; lessons: { id: string }[]; quiz: QuizQuestion[]; hours: number }
export interface QuizRecord { attempts: number; best: number; passed: boolean; lastAnswers: number[] }
export interface Progress { lessonsDone: Record<string, boolean>; quiz: Record<string, QuizRecord> }

export const EMPTY_PROGRESS: Progress = { lessonsDone: {}, quiz: {} };

export function scoreQuiz(answers: number[], questions: QuizQuestion[]) {
  const total = questions.length;
  const correct = questions.reduce((s, q, i) => s + (answers[i] === q.correct ? 1 : 0), 0);
  const ratio = total > 0 ? correct / total : 0;
  return { correct, total, ratio, passed: ratio >= PASS_RATIO };
}

export function isModuleUnlocked(index: number, modules: ModuleShape[], p: Progress): boolean {
  if (index <= 0) return true;
  const prev = modules[index - 1];
  return prev ? Boolean(p.quiz[prev.id]?.passed) : false;
}

export function isQuizUnlocked(m: ModuleShape, p: Progress): boolean {
  return m.lessons.every((l) => p.lessonsDone[l.id]);
}

export function recordAttempt(p: Progress, m: ModuleShape, answers: number[]): Progress {
  if (!isQuizUnlocked(m,p)) throw new Error('Conclua todas as aulas.');
  if (answers.length !== m.quiz.length || m.quiz.some((q,i)=>!Number.isInteger(answers[i]) || answers[i]<0 || answers[i]>=q.options.length)) throw new Error('Avaliação incompleta ou inválida.');
  const s = scoreQuiz(answers, m.quiz);
  const prev = p.quiz[m.id];
  return {
    ...p,
    quiz: {
      ...p.quiz,
      [m.id]: {
        attempts: (prev?.attempts ?? 0) + 1,
        best: Math.max(prev?.best ?? 0, s.ratio),
        passed: Boolean(prev?.passed) || s.passed,
        lastAnswers: answers,
      },
    },
  };
}

export function completedHours(modules: ModuleShape[], p: Progress): number {
  return modules.reduce((s, m) => s + (p.quiz[m.id]?.passed ? m.hours : 0), 0);
}
