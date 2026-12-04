# DASS — Interactive Data Analysis Textbook

An interactive companion textbook designed to follow along with **MIT 14.310x: Data Analysis for Social Scientists** on edX (Esther Duflo and Sara Ellison). Built with React, TypeScript, and Vite. This is an unofficial, community-created resource — not endorsed by MIT or edX.

## Features

- **10 chapters** covering the lecture series (data sources, exploratory analysis, probability, random variables, transformations, moments, special distributions)
- **Concept definitions** with a prerequisite graph and hoverable tooltips
- **KaTeX math rendering** for formulas inline and in display mode
- **Interactive quizzes** — 5 MCQs per chapter with instant feedback and explanations
- **Decision scenarios** — real-world dilemmas with guided reasoning
- **Flashcards** — 10 per chapter, flip-animated, filterable by chapter
- **Full-text search** — Ctrl+K modal with keyboard navigation
- **Dark mode** — system-aware with manual toggle and localStorage persistence
- **Reading progress bar** — scroll-tracking per page
- **Keyboard navigation** — arrow keys between chapters
- **Resource pages** — Glossary, Formula Sheet, Flashcards, Case Studies, Concept Map
- **Mobile-responsive** — collapsible sidebar with hamburger toggle

## Tech Stack

| Layer | Technology |
|-------|------------|
| Framework | React 19 + TypeScript |
| Build | Vite 8 |
| Styling | Tailwind CSS 3 |
| Math | KaTeX 0.16 |
| Charts | Recharts 2 |
| Animation | Framer Motion 11 |
| Tooltips | @floating-ui/react 0.26 |
| State | Zustand 5 |
| Routing | react-router-dom 7 (HashRouter) |

## Getting Started

```bash
npm install
npm run dev        # Dev server at http://localhost:5173
npm run typecheck  # TypeScript check (tsc -b)
npm run build      # Production build to dist/
npx vite preview   # Preview production build at http://localhost:4173
```

## Project Structure

```
src/
├── chapters/          # Ch1.tsx – Ch10.tsx (chapter content)
├── components/
│   ├── content/       # MathBlock, ChapterLayout, ExpandableReading,
│   │                  # KeyTakeaways, DecisionScenario, QuizSection, FlashCard
│   ├── layout/        # AppShell, SidebarNav, SearchModal
│   └── tooltip/       # ConceptLink, NestedTooltip, TooltipProvider
├── data/
│   ├── types.ts                 # Shared types (QuizQuestion, Flashcard, ConceptDefinition, …)
│   ├── parts/chN.tsx            # Per-chapter quizzes, flashcards, concepts, formulas, case studies
│   ├── conceptDefinitions.tsx   # Merges all concept definitions
│   ├── conceptGraph.ts          # Prerequisite graph and DAG validator
│   ├── quizData.ts              # Merged quiz questions
│   ├── flashcardData.ts         # Merged flashcards
│   ├── formulaData.ts           # Merged formula sheet
│   ├── caseStudyData.ts         # Merged case studies
│   └── searchIndex.ts           # Full-text search index
├── hooks/             # useDarkMode, useReadingProgress, useKeyboardNav
├── pages/             # Home, Glossary, Formulas, Flashcards, CaseStudies, ConceptMap
├── App.tsx            # Routes + lazy loading
└── main.tsx           # Entry point (HashRouter)
```

## Chapter Index

| # | Title | Topics |
|---|-------|--------|
| 1 | Data Is Plentiful, Beautiful, Insightful, Powerful | Why data matters, examples, correlation vs causation |
| 2 | Probability — Sample Spaces, Events, Axioms | Sample spaces, events, axioms, conditional probability, Bayes |
| 3 | Random Variables & Joint Distributions | Discrete/continuous RVs, PDF/CDF, joint PDF |
| 4 | Let's Get Data | Data sources, web scraping, APIs, human-subjects research |
| 5 | Exploratory Data Analysis | Histograms, KDE, empirical CDF, boxplots |
| 6 | Probability — Example with a Joint PDF | Support, normalization, marginals, conditionals |
| 7 | Probability — Functions of Random Variables | CDF method, transformations, convolution, order statistics |
| 8 | Probability — Transformations | Inverse-CDF sampling, exponential from uniform, auctions |
| 9 | Probability — Moments of a Distribution | Expectation, variance, conditional expectation, covariance |
| 10 | Special Distributions | Bernoulli, binomial, Poisson, exponential, normal |

## Component API Reference

### MathBlock
```tsx
<MathBlock math="\bar{X} \sim N(\mu, \sigma^2/n)" />    // display mode (default)
<MathBlock math="y = f(x)" inline />                     // inline mode
```

### DecisionScenario
```tsx
<DecisionScenario
  scenario="You are designing a study with a limited budget..."
  options={[
    { label: "Option A", feedback: "Why A is/isn't right...", isCorrect: false },
    { label: "Option B", feedback: "Why B works...", isCorrect: true },
  ]}
/>
```

## Source Material and Notes

- Built from the lecture slide PDFs of MIT 14.310x (Spring 2023). Text was extracted from the PDFs; some formulas were garbled in extraction and have been reconstructed and labelled in the chapters.
- Lecture 10 is labelled "Part II"; Part I is not in the source folder.
- Third-party figures in the slides are described in words, not reproduced.

## Deployment

The `.github/workflows/deploy.yml` builds the site and deploys it to GitHub Pages on every push to `main`. Enable Pages (source: GitHub Actions) in the repository settings first.

## License

Educational use. Based on MIT 14.310x course material. Not endorsed by MIT, MITx, or edX.
