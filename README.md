# Expense Tracker

A React web app for managing personal expenses, built with Vite and React Router.

## Features

- Add, edit and delete expenses
- Search, filter by category and sort expenses
- View total spending and category statistics
- Three pages with React Router navigation

## Pages

- `/` — Home page
- `/expenses` — Add, edit, delete, search, filter and sort expenses
- `/statistics` — Statistics by category

## React Concepts Used

- `useState` for data and form state
- Props and functions as props (`App` passes functions to child components)
- Lifting state up (shared expenses state lives in `App.jsx`)
- Immutable updates with the spread operator
- `map()`, `filter()` and `reduce()` for lists, filtering, totals and statistics
- `children` in the `Card` component
- React Router for navigation

## Getting Started

1. Install [Node.js](https://nodejs.org/) if you don't have it yet.
2. Clone the repository and open the project folder.
3. Install dependencies and start the dev server:

   npm install
   npm run dev

4. Open the local address shown in the terminal in your browser.

## Note

Data is stored in React state, so it resets to the sample data when the page is refreshed. LocalStorage is not used.
