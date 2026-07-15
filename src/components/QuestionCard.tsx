import React from "react";
import { Question } from "../types/types";

interface QuestionCardProps {
  questionData: Question;
  selectedAnswer: string | null;
  onAnswerSelect: (answer: string) => void;
}

export const QuestionCard: React.FC<QuestionCardProps> = ({
  questionData,
  selectedAnswer,
  onAnswerSelect,
}) => {
  return (
    <div className="w-full rounded-xl border border-emerald-500/40 bg-slate-950/70 p-4 shadow-xl shadow-emerald-500/10 sm:p-6">
      <h2 className="mb-4 text-lg font-semibold text-slate-100 sm:text-xl">
        {questionData.question}
      </h2>
      <div className="space-y-3">
        {questionData.options.map((option, index) => {
          const isSelected = selectedAnswer === option;

          return (
            <button
              key={index}
              onClick={() => onAnswerSelect(option)}
              className={`w-full rounded-md border px-4 py-3 text-left text-sm font-medium transition-colors duration-200 sm:text-base ${
                isSelected
                  ? "border-emerald-400 bg-emerald-500 text-slate-950 shadow-md shadow-emerald-500/20"
                  : "border-slate-700 bg-slate-900/80 text-slate-200 hover:bg-slate-800 hover:text-white"
              }`}
            >
              {option}
            </button>
          );
        })}
      </div>
    </div>
  );
};
