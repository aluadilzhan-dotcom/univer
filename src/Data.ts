export type Subject = { name: string; credits: number; score: number };
export type Lesson = { from: string; to: string; title: string; type: string; room: string };

export const DAY_SHORT = ['Дс', 'Сс', 'Ср', 'Бс', 'Жм', 'Сб'];
export const DAY_FULL = ['Дүйсенбі', 'Сейсенбі', 'Сәрсенбі', 'Бейсенбі', 'Жұма', 'Сенбі'];
export const MONTHS = [
  'Қаңтар', 'Ақпан', 'Наурыз', 'Сәуір', 'Мамыр', 'Маусым',
  'Шілде', 'Тамыз', 'Қыркүйек', 'Қазан', 'Қараша', 'Желтоқсан',
];

export const FACULTIES = [
  'Ақпараттық жүйелер',
  'Информатика',
  'Бизнес-аналитика',
  'Робототехника',
];

export const rand = (min: number, max: number) =>
  Math.floor(Math.random() * (max - min + 1)) + min;

/* ---------- Бағалар ---------- */

const SUBJECTS = [
  { name: 'Алгоритмдер және деректер құрылымы', credits: 3 },
  { name: 'Жоғары математика', credits: 4 },
  { name: 'Ағылшын тілі', credits: 3 },
  { name: 'Физика', credits: 3 },
  { name: 'Дерекқорлар', credits: 4 },
  { name: 'Веб-бағдарламалау', credits: 3 },
];

export function generateGrades(): Subject[] {
  return SUBJECTS.map((s) => ({ ...s, score: rand(62, 98) }));
}

function scoreToPoint(score: number): number {
  if (score >= 95) return 4.0;
  if (score >= 90) return 3.67;
  if (score >= 85) return 3.33;
  if (score >= 80) return 3.0;
  if (score >= 75) return 2.67;
  if (score >= 70) return 2.33;
  if (score >= 65) return 2.0;
  if (score >= 60) return 1.67;
  return 1.0;
}

export function calcGpa(grades: Subject[]): number {
  const credits = grades.reduce((sum, g) => sum + g.credits, 0);
  const points = grades.reduce((sum, g) => sum + scoreToPoint(g.score) * g.credits, 0);
  return Math.round((points / credits) * 100) / 100;
}

export const totalCredits = (grades: Subject[]) =>
  grades.reduce((sum, g) => sum + g.credits, 0);

export const randomAttendance = () => rand(86, 99);

/* ---------- Кесте ---------- */

const SLOTS: Record<number, [string, string]> = {
  1: ['09:00', '10:20'],
  2: ['10:30', '12:00'],
  3: ['13:00', '14:20'],
  4: ['14:30', '15:50'],
};

const L = (slot: number, title: string, type: string, room: string): Lesson => ({
  from: SLOTS[slot][0],
  to: SLOTS[slot][1],
  title,
  type,
  room,
});

// Дүйсенбі – Сенбі
export const WEEK: Lesson[][] = [
  [
    L(1, 'Жоғары математика', 'Дәріс', 'Ауд. 204'),
    L(2, 'Алгоритмдер және деректер құрылымы', 'Практика', 'Ауд. 312'),
    L(3, 'Ағылшын тілі', 'Практика', 'Ауд. 118'),
  ],
  [
    L(2, 'Физика', 'Дәріс', 'Ауд. 301'),
    L(3, 'Дерекқорлар', 'Дәріс', 'Ауд. 210'),
    L(4, 'Дерекқорлар', 'Практика', 'Ауд. 312'),
  ],
  [
    L(1, 'Алгоритмдер және деректер құрылымы', 'Дәріс', 'Ауд. 204'),
    L(2, 'Жоғары математика', 'Практика', 'Ауд. 215'),
    L(3, 'Веб-бағдарламалау', 'Практика', 'Ауд. 305'),
  ],
  [
    L(1, 'Ағылшын тілі', 'Практика', 'Ауд. 118'),
    L(2, 'Физика', 'Зертханалық жұмыс', 'Зертхана 2'),
    L(3, 'Веб-бағдарламалау', 'Дәріс', 'Ауд. 204'),
  ],
  [
    L(1, 'Дерекқорлар', 'Дәріс', 'Ауд. 210'),
    L(2, 'Алгоритмдер және деректер құрылымы', 'Практика', 'Ауд. 312'),
    L(3, 'Жоғары математика', 'Дәріс', 'Ауд. 204'),
  ],
  [
    L(1, 'Веб-бағдарламалау', 'Практика', 'Ауд. 305'),
    L(2, 'Ағылшын тілі', 'Практика', 'Ауд. 118'),
  ],
];

export const toMin = (t: string) => {
  const [h, m] = t.split(':').map(Number);
  return h * 60 + m;
};

// Дүйсенбі = 0 ... Жексенбі = 6
export const weekdayIndex = (d: Date) => (d.getDay() + 6) % 7;

export type NextLesson = { lesson: Lesson; when: string; isCurrent: boolean };

export function getNextLesson(now: Date): NextLesson | null {
  const nowMin = now.getHours() * 60 + now.getMinutes();
  const base = weekdayIndex(now);

  for (let offset = 0; offset < 8; offset++) {
    const d = (base + offset) % 7;
    if (d === 6) continue; // жексенбі — сабақ жоқ

    for (const lesson of WEEK[d]) {
      if (offset === 0) {
        if (toMin(lesson.to) <= nowMin) continue;
        if (toMin(lesson.from) <= nowMin) {
          return { lesson, when: 'Қазір жүріп жатыр', isCurrent: true };
        }
        const mins = toMin(lesson.from) - nowMin;
        return {
          lesson,
          when: mins < 60 ? `${mins} минутта` : `Бүгін ${lesson.from}`,
          isCurrent: false,
        };
      }
      return {
        lesson,
        when: offset === 1 ? 'Ертең' : DAY_FULL[d],
        isCurrent: false,
      };
    }
  }
  return null;
}