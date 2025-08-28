# User Directory App

A React + Redux Toolkit app that fetches users from ReqRes API and displays a directory with search, pagination, modal details, favorites, and theme toggle.

## Features

- Fetch paginated users from https://reqres.in/api/users?page=1
- Loading and error handling
- User list (photo, name, email)
- Pagination controls
- User detail modal
- Search/filter by name or email
- Favorites (localStorage)
- Dark/Light theme via Redux

## Tech

- React 19 + Vite
- Redux Toolkit

## Folder Structure

```
user-dashboard/
├─ public/
├─ src/
│  ├─ components/
│  │  ├─ Pagination.jsx
│  │  ├─ SearchBar.jsx
│  │  ├─ UserCard.jsx
│  │  └─ UserModal.jsx
│  ├─ App.css
│  ├─ App.jsx
│  ├─ index.css
│  └─ main.jsx
├─ store/
│  ├─ store.js
│  └─ usersSlice.js
├─ package.json
└─ vite.config.js
```

## Getting Started

1. Install deps:

```
npm install @reduxjs/toolkit react-redux
```

2. Run dev server:

```
npm run dev
```

## Notes

- API allows `page`, `per_page` and optional `delay` (e.g., `?delay=1`) to simulate slow network.
- Toggle theme from the header button.
- Click on a user to open the modal; click star to favorite.
