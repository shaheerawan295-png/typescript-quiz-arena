<div align="center">

# ⚡ TypeScript Quiz App

### Test your knowledge. Track your score. Level up your TypeScript.

A sleek, fully responsive quiz application built to challenge developers on TypeScript fundamentals — powered by **Next.js App Router**, strict **TypeScript** typing, and a striking dark, cyberpunk-inspired UI.

[![Next.js](https://img.shields.io/badge/Next.js-000000?style=for-the-badge&logo=next.js&logoColor=white)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://react.dev/)

</div>

---

## 📸 Visual Previews

**Home / Quiz Start Screen** — the entry point where users begin the quiz, view the first question, and start tracking their progress.

![Home Screen](./public/screenshots/home.png)

**Active Question Card** — dynamic option selection with real-time active/selected state highlighting.

![Question Card](./public/screenshots/question.png)

**Results / Completion Screen** — final score summary with a restart option.

![Results Screen](./public/screenshots/results.png)

> Replace the placeholder paths above with your actual screenshot files inside `./public/screenshots/`.

---

## ✨ Core Features

- **⚡ End-to-End Type Safety** — every question, option, and state slice is modeled with strict TypeScript interfaces, eliminating `any` and catching bugs at compile time
- **🎯 Dynamic Question Card** — real-time active/selected state tracking per option, driven by typed props
- **📊 Live Score Tracking** — score updates instantly as the user answers each question
- **🔁 Typed Navigation Logic** — `Next` / `Finish` flow controlled by a strongly typed `QuizStatus` state machine
- **🏁 Results & Restart Screen** — clean completion view with final score and one-click restart
- **📱 Fully Responsive UI** — optimized layouts across mobile, tablet, and desktop breakpoints
- **🎨 Modern Dark Theme** — Tailwind-powered cyberpunk aesthetic with teal/emerald accents
- **🧩 Reusable Components** — prop-driven, composable UI (`QuestionCard`) built for scalability

---

## 🛠️ Tech Stack

| Technology | Role |
|---|---|
| **Next.js (App Router)** | React framework — routing, rendering, project structure |
| **TypeScript** | Static typing, interfaces & generics for state/props |
| **Tailwind CSS** | Utility-first styling & responsive design |
| **React (Hooks)** | Client-side state management & UI logic |

---

## 📁 Project Architecture

```
quiz-app/
├── public/
│   └── screenshots/
│       ├── home.png
│       ├── question.png
│       └── results.png
├── src/
│   ├── app/
│   │   ├── layout.tsx
│   │   ├── page.tsx           # Main quiz page & core state logic
│   │   └── globals.css
│   ├── components/
│   │   └── QuestionCard.tsx   # Quiz question card UI (typed props)
│   ├── data/
│   │   └── questions.ts       # Quiz questions & answer bank
│   └── types/
│       └── types.ts           # Shared TypeScript interfaces & types
├── tailwind.config.ts
├── tsconfig.json
├── next.config.ts
├── package.json
└── README.md
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js `v18.17` or later
- npm / yarn / pnpm

### Installation

**1. Clone the repository**
```bash
git clone https://github.com/<your-username>/typescript-quiz-app.git
cd typescript-quiz-app
```

**2. Install dependencies**
```bash
npm install
```

**3. Run the development server**
```bash
npm run dev
```

**4. Open in your browser**
```
http://localhost:3000
```

### Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Starts the development server |
| `npm run build` | Creates an optimized production build |
| `npm run start` | Runs the production build |
| `npm run lint` | Runs ESLint checks |

---

## 🧬 Code Highlights

### Typed Data Contracts
All quiz data flows through strict interfaces defined in `types/types.ts`, ensuring every question, option, and state transition is validated at compile time.

```typescript
// src/types/types.ts

export interface QuizOption {
  id: string;
  text: string;
}

export interface Question {
  id: number;
  question: string;
  options: QuizOption[];
  correctAnswer: string;
}

export type QuizStatus = "not-started" | "in-progress" | "finished";

export interface QuizState {
  currentQuestionIndex: number;
  selectedAnswer: string | null;
  score: number;
  status: QuizStatus;
}
```

### Generic, Reusable State Hook
Quiz progression is managed through a generic hook so the same logic can safely drive any typed array of question objects.

```typescript
// src/app/page.tsx

function useQuiz<T extends Question>(questions: T[]) {
  const [state, setState] = useState<QuizState>({
    currentQuestionIndex: 0,
    selectedAnswer: null,
    score: 0,
    status: "not-started",
  });

  const selectAnswer = (answer: string) => {
    setState((prev) => ({ ...prev, selectedAnswer: answer }));
  };

  const nextQuestion = () => {
    setState((prev) => {
      const isCorrect =
        prev.selectedAnswer === questions[prev.currentQuestionIndex].correctAnswer;
      const isLast = prev.currentQuestionIndex === questions.length - 1;

      return {
        ...prev,
        score: isCorrect ? prev.score + 1 : prev.score,
        currentQuestionIndex: prev.currentQuestionIndex + 1,
        selectedAnswer: null,
        status: isLast ? "finished" : "in-progress",
      };
    });
  };

  return { state, selectAnswer, nextQuestion };
}
```

### Strictly Typed Component Props
```typescript
// src/components/QuestionCard.tsx

interface QuestionCardProps {
  question: Question;
  selectedAnswer: string | null;
  onSelect: (answer: string) => void;
}

export default function QuestionCard({
  question,
  selectedAnswer,
  onSelect,
}: QuestionCardProps) {
  return (
    <div className="rounded-xl border border-emerald-500/20 bg-slate-900/60 p-6">
      <h2 className="text-xl font-semibold text-white mb-4">{question.question}</h2>
      <div className="space-y-3">
        {question.options.map((option) => (
          <button
            key={option.id}
            onClick={() => onSelect(option.text)}
            className={`w-full text-left px-4 py-3 rounded-lg border transition-colors ${
              selectedAnswer === option.text
                ? "border-emerald-400 bg-emerald-500/10"
                : "border-slate-700 bg-slate-800/60 hover:border-slate-500"
            }`}
          >
            {option.text}
          </button>
        ))}
      </div>
    </div>
  );
}
```

---

## 📄 License

This project is licensed under the **MIT License** — feel free to fork, modify, and build on it.

---

<div align="center">

Built with ⚡ **TypeScript**, ▲ **Next.js**, and 🎨 **Tailwind CSS**

</div>