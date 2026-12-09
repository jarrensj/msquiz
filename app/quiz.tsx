"use client";

import { useState } from "react";
import Question, { type QuestionData } from "./question";
import SelectAllQuestion, {
  isAllRight,
  type SelectAllQuestionData,
} from "./select-all-question";

export type QuizQuestion = QuestionData | SelectAllQuestionData;

// A pick-one guess is the option picked. A select-all guess is every option
// checked.
type Guess = number | string[];

function readGuess(question: QuizQuestion, form: FormData): Guess {
  return "answers" in question
    ? form.getAll(question.question).map(String)
    : Number(form.get(question.question));
}

function isRight(question: QuizQuestion, guess: Guess) {
  return "answers" in question
    ? Array.isArray(guess) && isAllRight(question.answers, guess)
    : guess === question.answer;
}

export default function Quiz({ questions }: { questions: QuizQuestion[] }) {
  const [guesses, setGuesses] = useState<Guess[] | null>(null);

  return (
    <form
      className="flex flex-col items-center gap-4"
      onSubmit={(event) => {
        event.preventDefault();
        const form = new FormData(event.currentTarget);
        setGuesses(questions.map((question) => readGuess(question, form)));
      }}
    >
      {questions.map((question, index) => {
        const guess = guesses?.[index];

        return "answers" in question ? (
          <SelectAllQuestion
            key={question.question}
            {...question}
            guess={Array.isArray(guess) ? guess : undefined}
          />
        ) : (
          <Question
            key={question.question}
            {...question}
            guess={typeof guess === "number" ? guess : undefined}
          />
        );
      })}
      <div aria-live="polite" className="min-h-7">
        {guesses ? (
          <p>
            You got{" "}
            {guesses.filter((guess, i) => isRight(questions[i], guess)).length}{" "}
            of {questions.length} right.
          </p>
        ) : (
          <button type="submit" className="border px-2">
            Submit
          </button>
        )}
      </div>
    </form>
  );
}
