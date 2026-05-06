# AllTrain MVP Blueprint

## Product Direction

AllTrain teaches martial arts through structured daily practice. The app starts with Iaido and expands later to other arts by reusing the same foundation: art selection, goal intake, curriculum tracks, daily lessons, progress logging, review, and AI guidance.

The app should feel like a digital sensei: disciplined, specific, safety-aware, and adaptive. It should support serious students without pretending to replace a real instructor, dojo, federation, or grading examination.

## Core Features

### Martial Art Selection

The user chooses a martial art. The MVP enables Iaido only, while future arts can appear as locked or coming-soon options.

Future candidates include Kendo, Karate, Aikido, Judo, Boxing, Muay Thai, and Brazilian Jiu-Jitsu.

### Goal Intake

The app asks what the user wants and converts that goal into structured training settings.

Example goals:

- "I want to get to 2nd Dan in Iaido."
- "I want a disciplined beginner routine."
- "I want to prepare before joining a dojo."
- "I want a 90-day introduction to Iaido."

The app should collect:

- Current experience level.
- Target rank or milestone.
- Training frequency.
- Equipment available.
- Whether the user has dojo instruction.
- Physical limitations or safety concerns.
- Motivation and preferred intensity.

### Daily Training

Each day the app assigns one primary focus. A session should include:

- Today's technique or concept.
- Why it matters.
- Warmup or preparation.
- Step-by-step practice.
- Repetitions or time target.
- Common mistakes.
- Safety reminder.
- Reflection prompt.
- Completion check-in.

### Iaido Knowledge Library

The library should be structured as curriculum data, not freeform pages.

Initial categories:

- Etiquette and dojo behavior.
- Safety and equipment.
- History and purpose.
- Terminology.
- Posture and footwork.
- Sword handling fundamentals.
- Nukitsuke.
- Kiritsuke.
- Chiburi.
- Noto.
- Kata preparation.
- Rank readiness.

### Progress Tracking

The app should track:

- Completed lessons.
- Practice streak.
- Difficulty rating.
- Confidence rating.
- User notes.
- Review queue.
- Weak areas.
- Milestone readiness.

### AI Sensei

AI should personalize and explain the structured curriculum. It should not be the source of truth.

Good AI responsibilities:

- Convert user goals into training plans.
- Explain lessons at the student's level.
- Generate daily coaching language from approved curriculum content.
- Adapt future sessions based on practice logs.
- Quiz terminology and etiquette.
- Summarize progress.
- Recommend review sessions.

Guardrails:

- Do not invent techniques.
- Do not promise formal rank promotion.
- Do not encourage unsafe weapon handling.
- Encourage qualified in-person instruction for rank goals and correction.
- Make uncertainty explicit when style, lineage, or federation differences matter.

## App Screens

### 1. Choose Art

Purpose: pick the martial art to train.

MVP behavior:

- Iaido is selectable.
- Other arts are visible as future expansion.

### 2. Goal Setup

Purpose: capture the student's current state and destination.

Key fields:

- Goal statement.
- Experience level.
- Training schedule.
- Equipment.
- Dojo access.
- Limitations.
- Desired intensity.

### 3. Training Dashboard

Purpose: show what matters today.

Key elements:

- Current art and goal.
- Current phase.
- Today's lesson.
- Streak.
- Progress toward milestone.
- Review items.
- Start training action.

### 4. Daily Lesson

Purpose: guide the actual practice session.

Key elements:

- Today's focus.
- Objective.
- Warmup.
- Instruction steps.
- Drill prescription.
- Common mistakes.
- Safety note.
- Reflection prompt.
- Complete session action.

### 5. Technique Library

Purpose: browse and search approved knowledge.

Key elements:

- Categories.
- Techniques.
- Concepts.
- Rank relevance.
- Prerequisites.
- Safety notes.

### 6. Progress

Purpose: help the student see training patterns and readiness.

Key elements:

- Completed sessions.
- Streak.
- Confidence trend.
- Difficulty trend.
- Weak areas.
- Review queue.
- Milestone readiness summary.

### 7. AI Sensei Chat

Purpose: ask questions, request explanations, get quizzes, and adapt training.

Example prompts:

- "Explain noto more simply."
- "I struggled with posture today."
- "Quiz me on Iaido terms."
- "Give me a lighter practice session."
- "What should I focus on before testing?"

### 8. Profile and Path Settings

Purpose: update the training path as the student's life changes.

Key elements:

- Current goal.
- Practice schedule.
- Equipment.
- Experience level.
- Limitations.
- Notification preferences.

## Data Model

```ts
type User = {
  id: string;
  name: string;
  experienceLevel: "new" | "beginner" | "intermediate" | "advanced";
  selectedArtId: string;
  goalId: string;
  practiceDaysPerWeek: number;
  equipment: string[];
  trainingContext: "solo" | "dojo" | "both";
  limitations: string[];
};

type MartialArt = {
  id: string;
  name: string;
  description: string;
  status: "available" | "comingSoon";
};

type StyleTrack = {
  id: string;
  martialArtId: string;
  name: string;
  organizationOrLineage: string;
  notes: string;
};

type Goal = {
  id: string;
  userId: string;
  martialArtId: string;
  target: string;
  targetRank?: string;
  timeframe?: string;
  motivation?: string;
};

type Rank = {
  id: string;
  styleTrackId: string;
  name: string;
  order: number;
  requirements: string[];
};

type Technique = {
  id: string;
  martialArtId: string;
  styleTrackId: string;
  name: string;
  category: string;
  difficulty: 1 | 2 | 3 | 4 | 5;
  prerequisites: string[];
  description: string;
  steps: string[];
  commonMistakes: string[];
  safetyNotes: string[];
};

type Lesson = {
  id: string;
  techniqueId: string;
  title: string;
  objective: string;
  warmup: string[];
  instructions: string[];
  drills: string[];
  reflectionPrompt: string;
  estimatedMinutes: number;
};

type TrainingPlan = {
  id: string;
  userId: string;
  goalId: string;
  currentPhase: string;
  startDate: string;
  targetDate?: string;
};

type DailySession = {
  id: string;
  trainingPlanId: string;
  date: string;
  lessonId: string;
  status: "scheduled" | "completed" | "skipped";
  aiNotes?: string;
};

type PracticeLog = {
  id: string;
  userId: string;
  dailySessionId: string;
  completed: boolean;
  difficultyRating: 1 | 2 | 3 | 4 | 5;
  confidenceRating: 1 | 2 | 3 | 4 | 5;
  notes: string;
  createdAt: string;
};
```

## MVP Scope

### Include

- Iaido only.
- Beginner path.
- Goal intake.
- Daily dashboard.
- Daily lesson screen.
- Structured technique library.
- Practice completion and logging.
- Progress screen.
- AI Sensei chat grounded in curriculum data.

### Exclude For Now

- Video analysis.
- Formal rank certification.
- Multiple martial arts.
- Payments.
- Social features.
- Full federation-specific grading.
- Native mobile app release.

## First Success Criterion

A beginner can enter a goal, receive a clear Iaido daily lesson, practice it, log how it went, and get adaptive AI guidance for the next session.
