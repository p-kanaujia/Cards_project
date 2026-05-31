# 04-Cards Project

A React + Vite job cards display app showcasing a collection of job postings in a clean card layout.

## Project Overview

This project is built with:
- React 19
- Vite 4
- ESLint for code quality
- `lucide-react` for icons

The app renders a list of company job cards using a reusable `Cards` component. Each card shows:
- Company logo
- Company name
- Job title
- Posted date
- Job type tags
- Salary information
- Location
- Save and Apply buttons

## Features

- Responsive card layout for job listings
- Reusable component structure in `src/componets/cards.jsx`
- Data-driven rendering from a hardcoded job array in `src/App.jsx`
- Quick development experience with Vite hot module replacement

## Installation

1. Clone the repository
2. Open the `04-cards` folder
3. Install dependencies:

```bash
npm install
```

## Available Scripts

From the `04-cards` directory, run:

- `npm run dev` — start the development server
- `npm run build` — create a production build
- `npm run preview` — preview the production build locally
- `npm run lint` — run ESLint checks

## Project Structure

- `src/App.jsx` — main app component and job data list
- `src/componets/cards.jsx` — reusable card component used for each job
- `src/main.jsx` — React entry point
- `src/App.css` / `src/index.css` — app styling
- `package.json` — project metadata and scripts

## Notes

This is a frontend-only demo app, ideal for showcasing UI skills and component-based design. The data is currently static and can be extended to use external APIs or dynamic state in the future.
