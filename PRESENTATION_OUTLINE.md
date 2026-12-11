# PowerPoint presentation outline

## Slide 1 — Title
**AccessHub: Permission Matrix UI**
Frontend Development Internship Assessment FE-033

## Slide 2 — Problem and objective
Build a standalone prototype for a fictional client to manage role-based permissions. No real company integration is used.

## Slide 3 — Technology stack
React, TypeScript, Vite, CSS and Lucide icons. Explain that React builds reusable UI, TypeScript defines safe data shapes, and Vite runs/builds the app.

## Slide 4 — Main features
Role selection, permission toggles, pending-change counter, save/reset simulation, CSV export and second sample dataset.

## Slide 5 — Component architecture
`App.tsx` owns state and mock data. `PermissionMatrix.tsx` receives typed props and a callback. `types.ts` defines the data contracts. `data.ts` contains two sample datasets.

## Slide 6 — UI states and accessibility
Loading, error, empty and normal states; semantic table; keyboard focus; accessible switch labels; responsive layout.

## Slide 7 — Testing and demonstration
Demonstrate role selection, toggle, save, reset, alternate dataset, loading/error recovery, CSV export and mobile layout. Mention `npm run build`.

## Slide 8 — Conclusion
A reusable, responsive permission-matrix prototype built with mock data and ready for future API integration.
