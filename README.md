# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

-   [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
-   [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## File Structure

```
day-40-HW-ReactRedux-Structure
├─ eslint.config.js
├─ index.html
├─ jsconfig.json
├─ package-lock.json
├─ package.json
├─ public
│  └─ vite.svg
├─ README.md
├─ src
│  ├─ App.jsx
│  ├─ components
│  │  └─ Navigation
│  │     └─ index.jsx
│  ├─ features
│  │  ├─ post
│  │  │  ├─ actions.js
│  │  │  ├─ consts.js
│  │  │  ├─ hooks.js
│  │  │  ├─ index.js
│  │  │  └─ reducer.js
│  │  └─ user
│  │     ├─ actions.js
│  │     ├─ consts.js
│  │     ├─ hooks.js
│  │     ├─ index.js
│  │     └─ reducer.js
│  ├─ index.css
│  ├─ layouts
│  │  └─ DefaultLayout.jsx
│  ├─ main.jsx
│  ├─ pages
│  │  ├─ Home
│  │  │  └─ index.jsx
│  │  ├─ NotFound
│  │  │  └─ index.jsx
│  │  ├─ PostsList
│  │  │  ├─ index.jsx
│  │  │  └─ PostsList.module.css
│  │  └─ UsersList
│  │     └─ index.jsx
│  ├─ services
│  │  ├─ post
│  │  │  ├─ hooks.js
│  │  │  ├─ index.js
│  │  │  └─ services.js
│  │  └─ user
│  │     ├─ hooks.js
│  │     ├─ index.js
│  │     └─ services.js
│  ├─ store
│  │  ├─ index.js
│  │  └─ rootReducer.js
│  └─ utils
│     └─ httpRequest.js
└─ vite.config.js

```
