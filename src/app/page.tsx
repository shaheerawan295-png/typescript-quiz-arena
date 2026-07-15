'use client';
import { QuizQuestion } from "../data/questions";
import { QuestionCard } from "../components/QuestionCard";
import { QuizStatus } from "../types/types";
import { useState } from "react";

export default function Home() {
  const [status, setStatus] = useState<QuizStatus>("NOT_STARTED");
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState<number>(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [score, setScore] = useState<number>(0);

  const handleStartQuiz = () => {
    setStatus("PLAYING");
    setCurrentQuestionIndex(0);
    setScore(0);
    setSelectedAnswer(null);
  };

  const handleAnswerSelect = (answer: string) => {
    setSelectedAnswer(answer);
  };

  const handleNext = () => {
    if (selectedAnswer === QuizQuestion[currentQuestionIndex].correctAnswer) {
      setScore((prev) => prev + 1);
    }

    if (currentQuestionIndex < QuizQuestion.length - 1) {
      setCurrentQuestionIndex((prev) => prev + 1);
      setSelectedAnswer(null);
    } else {
      setStatus("COMPLETED");
    }
  };

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-transparent px-4 py-8 text-slate-100 sm:px-6 lg:px-8">
      <div className="w-full max-w-2xl text-center">
        <h1 className="mb-8 text-3xl font-extrabold tracking-tight text-emerald-400 sm:text-4xl">
          TypeScript Quiz App
        </h1>

        {status === "NOT_STARTED" && (
          <button
            onClick={handleStartQuiz}
            className="rounded-lg bg-emerald-500 px-6 py-3 font-semibold text-slate-950 shadow-lg shadow-emerald-500/20 transition-colors duration-200 hover:bg-emerald-400"
          >
            Start Quiz
          </button>
        )}

        {status === "PLAYING" && (
          <div className="flex w-full flex-col items-center gap-4">
            <QuestionCard
              questionData={QuizQuestion[currentQuestionIndex]}
              selectedAnswer={selectedAnswer}
              onAnswerSelect={handleAnswerSelect}
            />
            <button
              onClick={handleNext}
              disabled={!selectedAnswer}
              className={`w-full rounded-lg border border-transparent px-4 py-3 font-semibold text-slate-950 transition-colors duration-200 ${
                selectedAnswer
                  ? "bg-emerald-500 shadow-lg shadow-emerald-500/20 hover:bg-emerald-400"
                  : "cursor-not-allowed bg-slate-400/70 text-slate-700"
              }`}
            >
              {currentQuestionIndex === QuizQuestion.length - 1 ? "FINISH" : "NEXT"}
            </button>
          </div>
        )}

        {status === "COMPLETED" && (
          <div className="w-full rounded-xl border border-emerald-500/40 bg-slate-950/70 p-6 text-center shadow-xl shadow-emerald-500/10 sm:p-8">
            <h2 className="mb-4 text-2xl font-bold text-emerald-400">Quiz Completed</h2>
            <p className="mb-6 text-base text-slate-300 sm:text-lg">
              Your Score: <span className="font-semibold text-slate-100">{score}</span> / {QuizQuestion.length}
            </p>
            <button
              onClick={handleStartQuiz}
              className="rounded-lg bg-emerald-500 px-4 py-2 font-semibold text-slate-950 transition-colors duration-200 hover:bg-emerald-400"
            >
              Play Again
            </button>
          </div>
        )}
      </div>
    </main>
  );
}
