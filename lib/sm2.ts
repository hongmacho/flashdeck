export interface SM2Result {
  interval: number;
  repetitions: number;
  easeFactor: number;
  dueDate: string;
}

// quality: 0=완전실패, 1=어려움, 2=힘들게기억, 3=알지만실수, 4=기억, 5=완벽
export function calculateSM2(
  quality: number,
  repetitions: number,
  easeFactor: number,
  interval: number
): SM2Result {
  let newRepetitions = repetitions;
  let newEaseFactor = easeFactor;
  let newInterval = interval;

  if (quality >= 3) {
    if (repetitions === 0) newInterval = 1;
    else if (repetitions === 1) newInterval = 6;
    else newInterval = Math.round(interval * easeFactor);
    newRepetitions = repetitions + 1;
  } else {
    newRepetitions = 0;
    newInterval = 1;
  }

  newEaseFactor = easeFactor + (0.1 - (5 - quality) * (0.08 + (5 - quality) * 0.02));
  if (newEaseFactor < 1.3) newEaseFactor = 1.3;

  const due = new Date();
  due.setDate(due.getDate() + newInterval);
  const dueDate = due.toISOString().split("T")[0];

  return {
    interval: newInterval,
    repetitions: newRepetitions,
    easeFactor: Math.round(newEaseFactor * 100) / 100,
    dueDate,
  };
}
