# Todo

A responsive task management web application designed to make daily planning simple, intuitive, and enjoyable.

Built with React and TypeScript, featuring a custom pastel design system, an interactive calendar, personalized task lists, and daily progress tracking.

## Features

- Create, edit, delete, complete, and reopen tasks.
- Add descriptions, due dates, and scheduled times.
- Organize tasks into customizable lists.
- Search tasks by title and description.
- Filter active, today's, and completed tasks.
- Automatically group tasks by due date.
- Highlight overdue tasks.
- Browse an interactive calendar and manage tasks for selected dates.
- Track daily progress with a circular progress indicator.
- View a daily schedule organized by time.
- Automatically save tasks and lists using localStorage.
- Use the application across mobile, tablet, and desktop devices.

## Tech Stack

- **React** — component-based user interface
- **TypeScript** — static typing
- **Vite** — development and build tooling
- **CSS Modules** — component-scoped styling
- **CSS Custom Properties** — design system and reusable style tokens
- **Lucide React** — interface icons
- **Fontsource / Manrope** — locally hosted typography
- **localStorage** — client-side data persistence
- **ESLint & Prettier** — code quality and formatting

## Getting Started

### Prerequisites

- Node.js 24 LTS (recommended)
- npm
- Git

### Installation

Clone the repository:

```bash
git clone https://github.com/kdr-m/todo-list.git
```

Navigate to the project directory:

```bash
cd todo-list
```

Install dependencies:

```bash
npm ci
```

Start the development server:

```bash
npm run dev
```

Open `http://localhost:5173` in your browser.

## Available Scripts

| Command           | Description                  |
| ----------------- | ---------------------------- |
| `npm run dev`     | Start the development server |
| `npm run build`   | Create a production build    |
| `npm run preview` | Preview the production build |
| `npm run lint`    | Run ESLint                   |

## Technical Highlights

- Reusable React components and custom hooks.
- Strict TypeScript configuration.
- Responsive layouts using CSS Grid and Flexbox.
- Custom design system with reusable color, spacing, and typography tokens.
- Calendar implementation without external calendar libraries.
- Native HTML dialog elements for modal interactions.
- Keyboard navigation and visible focus states.
- Local storage validation and error handling.
- Backward compatibility with previously stored task data.
- Optimized font assets using WOFF2 and Unicode subsets.
- Automatic daily progress updates when the date changes.
- Automated deployment to GitHub Pages using GitHub Actions.

## Data Storage

Tasks and custom lists are stored locally in the browser.

The application does not require a backend, an account, or an external database. Data is specific to the current browser and is not synchronized across devices.

## Live Demo

[Open Todo](https://kdr-m.github.io/todo-list/)

Try the application directly in your browser. No installation or registration required.

## Author

**Kadriya**

[GitHub — kdr-m](https://github.com/kdr-m)
