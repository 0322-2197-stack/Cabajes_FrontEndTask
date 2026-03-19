# Task Manager Dashboard (React + TypeScript)

A simple single-page React app built with TypeScript that demonstrates:

- Interfaces for typed data structures (`Task`, `TaskListProps`)
- ES6 arrow functions and spread operator (`...`) for immutable state updates
- State updates for a list of objects (add + toggle tasks)
- React Hooks (`useEffect` for simulated fetch, `useCallback` for handlers)
- Parent/Child components with Props + Callbacks
- Basic Flexbox-based CSS layout

## Project structure

- `src/App.tsx` - Parent component and dashboard logic
- `src/components/TaskList.tsx` - Child component receiving typed props
- `src/types.ts` - Shared TypeScript interfaces
- `src/styles.css` - Flexbox layout and styling

## Run locally

```powershell
npm install
npm run dev
```

Then open the local URL shown by Vite.

## Build

```powershell
npm run build
npm run preview
```

## Notes on Hooks + TypeScript

- `useEffect` in `App.tsx` simulates a fetch on mount and initializes `Task[]` state.
- `useCallback` keeps `handleToggleTask` and `handleAddTask` stable across re-renders.
- Interface typing ensures every task object has `id`, `title`, and `completed`.
