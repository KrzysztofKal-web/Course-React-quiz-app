<!-- Generated instructions for AI coding agents. Keep concise and actionable. -->
# Repo summary & quick start

- Project type: small Vite + React app (no backend). Entry: `src/main.jsx`, top-level component `src/App.jsx`.
- Run dev server: `npm run dev`. Build: `npm run build`. Lint: `npm run lint` (ESLint configured).

# Big picture architecture

- UI-only quiz app. Questions are static and loaded from `src/questions.js`.
- Main components (see `src/components`):
  - `Quiz.jsx`: central coordinator — holds `userAnswers` and `answerState`, computes active question, and renders `QuestionTimer` + `Answers`.
  - `Answers.jsx`: presents shuffled answers (uses a `useRef` to initialize/shuffle once) and calls `onSelectAnswer`.
  - `QuestionTimer.jsx`: timer component (note: `Quiz.jsx` passes `key={activeQuestionIndex}` to reset it between questions).
  - `Header.jsx`: static app header and logo.
- Asset location: `src/assets` (images like `quiz-logo.png`, `quiz-complete.png`).

# Data & control flow patterns (important for code changes)

- Source of truth for current progress: `Quiz.jsx` local state `userAnswers` (array of selected answers) and `answerState` ("", "selected", "correct", "wrong").
- Active question index is computed as `answerState === "" ? userAnswers.length : userAnswers.length - 1` — follow this when adding features that change progression logic.
- Timer reset pattern: `QuestionTimer` is re-mounted by toggling `key={activeQuestionIndex}` in `Quiz.jsx`. Use the same approach when you need a clean component lifecycle.
- Answer shuffling: `Answers.jsx` uses `useRef` to persist a shuffled array across renders (it sets `shuffleAnswers.current = answers` once). Avoid re-shuffling on every render.
- Event naming conventions: handlers are passed as props named `onSelectAnswer`, `ontimeout` (timer callback). Keep `onXxx` naming for callbacks.

# Conventions & gotchas discovered in the codebase

- Components are plain functional components with named exports where appropriate. Files use `.jsx` for components.
- Project uses ESM (`type: "module"` in `package.json`) and Vite — prefer native ESM imports and avoid CommonJS.
- No network layer or API calls — expect local-only changes unless integrating external services.
- Key usage: components that must reset use React `key` (example: `QuestionTimer` is keyed by `activeQuestionIndex`).
- Shallow equality assumptions: `Answers` uses answer strings as `key` for list items — if answers can duplicate, change keys to a unique id.

# Tests, CI, and tooling

- No tests or CI configs detected. Linting is available via `npm run lint`.
- Dev dependency highlights: `vite`, `@vitejs/plugin-react`, `eslint` and React types. Keep edits compatible with React 19 APIs.

# Examples & copy-paste patterns

- Reset timer on new question:

  - in `src/components/Quiz.jsx`:
    - ` <QuestionTimer timeout={10000} ontimeout={handleSkipAnswer} key={activeQuestionIndex} />`

- Shuffle answers once per question:

  - in `src/components/Answers.jsx`:
    - `const shuffleAnswers = useRef(); if (!shuffleAnswers.current) { shuffleAnswers.current = answers; shuffleAnswers.current.sort(() => Math.random() - 0.5); }`

- Mark answer selection flow (in `Quiz.jsx`): set state to "selected", then evaluate correctness after a timeout, set `answerState` to "correct"/"wrong", then push selected answer into `userAnswers`.

# When making changes, prefer small, local edits:

- This repo is small and stateful in `Quiz.jsx`; most feature changes live there. Avoid widespread refactors unless adding new cross-cutting concerns (routing, remote APIs).

# What the agent should not assume

- There are no tests or CI; do not assume test harness exists.
- There is no backend; do not add server-side assumptions without instruction.

# If you need to run or debug locally

- Install and run dev server:

  - `npm install`
  - `npm run dev`

- Lint-only check: `npm run lint`.

# Contact / next steps

- If you want me to also add examples for integrating a remote API, tests, or CI config, say which one and I'll draft the changes.
