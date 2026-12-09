import { useState } from "react";

export type SelectAllQuestionData = {
  question: string;
  // Every right option. A guess is only right if it checks all of these and
  // nothing else.
  answers: string[];
  options: string[];
};

export function isAllRight(answers: string[], guess: string[]) {
  return (
    guess.length === answers.length &&
    answers.every((answer) => guess.includes(answer))
  );
}

export default function SelectAllQuestion({
  question,
  answers,
  options,
  guess,
}: SelectAllQuestionData & { guess?: string[] }) {
  const [checked, setChecked] = useState<string[]>([]);
  // List the answers in the order the options show them.
  const answerList = new Intl.ListFormat("en").format(
    options.filter((option) => answers.includes(option)),
  );

  return (
    <fieldset
      disabled={guess !== undefined}
      className="flex flex-col items-center gap-2"
    >
      <legend className="text-center">
        {question}
        <span className="block text-sm opacity-70">Select all that apply.</span>
      </legend>
      <div className="flex flex-wrap justify-center gap-3">
        {options.map((option) => (
          // Bold because browsers barely mark the checked box once it's disabled.
          <label
            key={option}
            className={`flex items-center gap-1 ${guess?.includes(option) ? "font-bold" : ""}`}
          >
            <input
              type="checkbox"
              name={question}
              value={option}
              // Like the pick-one questions, make people answer before
              // submitting: at least one box has to be checked.
              required={checked.length === 0}
              onChange={(event) =>
                setChecked(
                  event.target.checked
                    ? [...checked, option]
                    : checked.filter((other) => other !== option),
                )
              }
            />
            {option}
          </label>
        ))}
      </div>
      <p className="min-h-6 text-center">
        {guess !== undefined &&
          (isAllRight(answers, guess)
            ? `Correct! It's ${answerList}.`
            : `Not quite. It's ${answerList}.`)}
      </p>
    </fieldset>
  );
}
