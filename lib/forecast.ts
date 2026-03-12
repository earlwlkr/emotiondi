type Theme = {
  title: string;
  summary: string;
  mood: number;
  energy: number;
  tone: string;
};

type PeriodTemplate = {
  title: string;
  feel: string;
  body: string;
  support: string;
  watchFor: string;
};

type Prompt = {
  title: string;
  body: string;
};

const themes: Theme[] = [
  {
    title: "Soft Momentum",
    summary: "The day opens gently and rewards steady effort over intensity.",
    mood: 7,
    energy: 6,
    tone: "grounded",
  },
  {
    title: "Luminous Reset",
    summary: "There is space to re-center, simplify, and let clarity return.",
    mood: 8,
    energy: 5,
    tone: "clear",
  },
  {
    title: "Quiet Depth",
    summary: "Feelings run a little deeper, but they can become useful insight.",
    mood: 6,
    energy: 4,
    tone: "reflective",
  },
  {
    title: "Warm Horizon",
    summary: "Connection and optimism are easier to access than they first appear.",
    mood: 8,
    energy: 7,
    tone: "open",
  },
  {
    title: "Velvet Focus",
    summary: "A composed kind of concentration supports intentional choices.",
    mood: 7,
    energy: 7,
    tone: "centered",
  },
];

const periodSets: Record<string, PeriodTemplate[]> = {
  grounded: [
    {
      title: "Ease into motion",
      feel: "steady",
      body: "Start with one clear promise to yourself. Progress will feel better than pressure.",
      support: "A slower morning ritual",
      watchFor: "Overcommitting before noon",
    },
    {
      title: "Protect the exhale",
      feel: "restorative",
      body: "Tonight asks for soft edges. Choose the conversation or activity that lowers the temperature.",
      support: "Low lighting and fewer tabs",
      watchFor: "Trying to finish everything",
    },
    {
      title: "Build on what worked",
      feel: "assured",
      body: "Tomorrow benefits from continuity. Repeat one helpful habit instead of inventing a new system.",
      support: "Simple planning",
      watchFor: "Mistaking novelty for progress",
    },
  ],
  clear: [
    {
      title: "Name what matters",
      feel: "clean",
      body: "Mental weather improves when priorities are visible. Write them down and let the noise fall away.",
      support: "A blank page",
      watchFor: "Checking in with everyone first",
    },
    {
      title: "Release leftover static",
      feel: "light",
      body: "This evening is well suited to closure. A tidy room or a short walk could reset your internal pace.",
      support: "Quiet music",
      watchFor: "Replaying old friction",
    },
    {
      title: "Welcome cleaner energy",
      feel: "renewed",
      body: "Tomorrow carries a fresher charge. Enter it with less explanation and more trust in your instincts.",
      support: "A short morning pause",
      watchFor: "Returning to solved problems",
    },
  ],
  reflective: [
    {
      title: "Listen before reacting",
      feel: "deep",
      body: "Today has emotional texture. Let your first response be observation, not correction.",
      support: "More silence than usual",
      watchFor: "Absorbing everyone else's mood",
    },
    {
      title: "Lower the volume",
      feel: "tender",
      body: "Tonight favors honesty in small doses. Keep the evening kind, private, and slightly slower.",
      support: "A familiar comfort",
      watchFor: "Late-night mental spirals",
    },
    {
      title: "Carry insight forward",
      feel: "wise",
      body: "Tomorrow becomes easier if you keep only the lesson, not the weight that revealed it.",
      support: "A note to your future self",
      watchFor: "Reopening settled feelings",
    },
  ],
  open: [
    {
      title: "Move toward warmth",
      feel: "bright",
      body: "The day responds well to contact and shared momentum. Reach toward the people who make you softer.",
      support: "An honest message",
      watchFor: "Spreading your attention too thin",
    },
    {
      title: "Let pleasure be enough",
      feel: "golden",
      body: "Tonight can be simple and satisfying. Choose presence over performance.",
      support: "A meal without rushing",
      watchFor: "Adding extra obligations",
    },
    {
      title: "Keep the door open",
      feel: "hopeful",
      body: "Tomorrow still carries some warmth. Protect it with clear boundaries and a generous pace.",
      support: "Loose plans",
      watchFor: "Starting the day in a sprint",
    },
  ],
  centered: [
    {
      title: "Aim your attention carefully",
      feel: "composed",
      body: "You have enough energy to do meaningful work if you keep your field of focus narrow.",
      support: "Time blocking",
      watchFor: "Drifting into reactive tasks",
    },
    {
      title: "Make room for softness",
      feel: "velvet",
      body: "The evening works best with elegance and restraint. One nourishing choice is more powerful than many small ones.",
      support: "Putting the phone away early",
      watchFor: "Staying switched on too long",
    },
    {
      title: "Continue with intention",
      feel: "measured",
      body: "Tomorrow offers reliable momentum. Use it for the thing that matters, not the thing that shouts loudest.",
      support: "A deliberate first hour",
      watchFor: "Defaulting to urgency",
    },
  ],
};

const prompts: Prompt[] = [
  {
    title: "A question for the day",
    body: "What would feel different if I let steadiness count as enough today?",
  },
  {
    title: "A small check-in",
    body: "Where am I asking for intensity when gentleness would work better?",
  },
  {
    title: "A reflective note",
    body: "Which feeling is asking to be heard instead of hurried away?",
  },
  {
    title: "A forward glance",
    body: "What kind of atmosphere do I want tomorrow to inherit from tonight?",
  },
];

function getDayOfYear(date: Date) {
  const start = Date.UTC(date.getUTCFullYear(), 0, 0);
  const current = Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate());
  return Math.floor((current - start) / 86400000);
}

export function formatForecastDate(date: Date) {
  return new Intl.DateTimeFormat("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
  }).format(date);
}

function parseDayKey(dayKey?: string) {
  if (!dayKey) {
    return new Date();
  }

  const parsed = new Date(`${dayKey}T00:00:00Z`);
  return Number.isNaN(parsed.getTime()) ? new Date() : parsed;
}

export function buildForecastForDate(date: Date) {
  const normalized = new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate()));
  const index = getDayOfYear(normalized);
  const theme = themes[index % themes.length];
  const periods = periodSets[theme.tone].map((period, periodIndex) => ({
    ...period,
    name: ["Today", "Tonight", "Tomorrow"][periodIndex],
  }));
  const prompt = prompts[index % prompts.length];
  const dayKey = normalized.toISOString().slice(0, 10);
  const overview = `Today's emotional climate feels ${theme.tone}, with mood at ${theme.mood}/10 and energy at ${theme.energy}/10.`;
  const shareText = [
    `${formatForecastDate(normalized)}: ${theme.title}`,
    theme.summary,
    ...periods.map((period) => `${period.name}: ${period.body}`),
    `Prompt: ${prompt.body}`,
  ].join("\n");

  return {
    date: normalized,
    dayKey,
    theme,
    periods,
    prompt,
    overview,
    shareText,
  };
}

export function buildForecastForDayKey(dayKey?: string) {
  return buildForecastForDate(parseDayKey(dayKey));
}
