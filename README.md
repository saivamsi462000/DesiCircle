# DesiCircle Component Architecture

This is a Vite + React + Tailwind refactor of the original single-file landing page into a component-based project structure.

## Structure

- `src/App.jsx` – page orchestration and state wiring
- `src/components/layout` – header/navigation
- `src/components/home` – hero, services, cities, quick message, inbox, saved, support
- `src/components/listings` – area filter, listings section, listing card
- `src/components/dating` – dating discovery and premium teaser
- `src/components/modals` – auth, post, ride request, premium
- `src/data/appData.js` – mock content and seed data
- `src/hooks` – derived-state hooks for recent/saved/filtered posts
- `src/utils/logo.js` – logo asset path helper

## Run locally

```bash
npm install
npm run dev
```

## Notes

- I replaced the container-only image path with a public placeholder logo so the app runs in a normal React project.
- This remains a frontend MVP with local state and mock data.
- Next logical step: connect auth, persistent storage, and real APIs with Firebase or Supabase.
