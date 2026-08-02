# NSP Task Manager — GitLab to GitHub Migration

> DevOps Assignment 11 · Legacy Repo Migration  
> Simple Task Manager app in HTML/JS and Angular

---

## Project Structure

```
git-migration-project/
├── html-js-app/          ← Vanilla HTML + CSS + JavaScript
│   ├── index.html
│   ├── style.css
│   └── app.js
│
├── angular-app/          ← Angular 17 (TypeScript)
│   ├── angular.json
│   ├── package.json
│   ├── tsconfig.json
│   └── src/
│       ├── index.html
│       ├── main.ts
│       ├── styles.css
│       └── app/
│           ├── app.component.ts
│           ├── app.component.html
│           └── app.component.css
│
├── .gitignore
└── README.md
```

---

## Run HTML/JS App

Just open in browser — no installation needed:
```
html-js-app/index.html  →  double-click to open
```

---

## Run Angular App

```bash
cd angular-app
npm install
npm start
```
Open http://localhost:4200

---

## GitLab → GitHub Migration Steps

See the Git commands below to push to GitLab first, then migrate to GitHub.
