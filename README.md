# Core Frontend

Frontend web for the **Finly** system, built with **React + TypeScript** and a modern stack focused on maintainability, scalability, and user experience.

---

## 🚀 Tech Stack

- **Main framework:** [React 18](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)  
- **UI:** [Flowbite React](https://flowbite-react.com/) + [TailwindCSS](https://tailwindcss.com/)  
- **Routing:** [React Router v6](https://reactrouter.com/)  
- **Data fetching & caching:** [TanStack Query (React Query)](https://tanstack.com/query/v4)  
- **State/context:** React Context API + custom hooks  
- **Authentication:** [Supabase Auth](https://supabase.com/) (persistent and ephemeral modes)  
- **Internationalization:** [i18next](https://www.i18next.com/)  
- **Dark mode:** custom `useDarkMode` hook with `localStorage` and `prefers-color-scheme`.

---

## ✨ Features

- Login with Supabase, supporting *remember me* (persistent) and *ephemeral session*.  
- Protected routes using `RequireAuth`.  
- Dashboard with:
  - KPIs (income, expenses, net balance).  
  - Interactive charts (`Recharts`):  
    - Income vs Expenses.  
    - Category breakdown.  
    - Net balance trend.  
    - Top categories.  
  - Recent transactions.  
- Management modules:
  - **Accounts** (banks, cash, cards, etc.)  
  - **Categories** (income/expenses with color picker).  
  - **Transactions** (income/expense movements).  
- Responsive UI:
  - Sidebar (desktop and mobile variants).  
  - Topbar with user menu, language switch, theme toggle, and logout.  
- Multi-language support (e.g., `en`, `es`).  
- Persistent dark mode.  

---

## 🏗️ Architecture

```
src/
├── components/       # Reusable UI components
│   ├── Dashboard/    # Dashboard charts and widgets
│   ├── utils/        # Form fields (InputField, SelectField, etc.)
│   └── Contexts/     # Context providers (DashboardContext, CategoriesContext, etc.)
├── hooks/            # Custom hooks (useAuth, useDarkMode, useDashboardData, etc.)
├── lib/              # Config (supabaseClient, RequireAuth, etc.)
├── routes/           # Routes definition
├── views/            # Feature views (LoginPage, DashboardPage, etc.)
├── index.css         # Global styles (Tailwind)
└── main.tsx          # Application entry point
```

---

## 🔑 Environment Variables

Create a `.env` file in the project root with:

```env
VITE_SUPABASE_URL=<your-supabase-url>
VITE_SUPABASE_KEY=<your-supabase-anon-key>
```

Optional variables:
```env
VITE_DEFAULT_LANG=en
```

---

## 📜 Scripts

Available npm scripts:

- `npm run dev` — Start the dev server with Vite.  
- `npm run build` — Build for production.  
- `npm run preview` — Preview the production build.  
- `npm run lint` — Run ESLint checks.  
- `npm test` — Execute unit testing.

---

## 📂 Public Assets

- `favicon.ico` — placed in `/public` and automatically included in `index.html`.  

---

## 🔒 Security Notes

- Sessions are managed via Supabase (`persistent` or `ephemeral`).  
- Tokens are stored in `localStorage` (persistent) or `sessionStorage` (ephemeral).  
- `RequireAuth` ensures private routes cannot be accessed without a valid Supabase session.  



<h2>Previews</h2>

<img src="preview/unknown%2011.png" width="629" />
<img src="preview/unknown.png" width="629" />
<img src="preview/unknown%2012.png" width="197" />
<img src="preview/unknown%202.png" width="216" />
<img src="preview/unknown%203.png" width="216" />
<img src="preview/unknown%204.png" width="629" />
<img src="preview/unknown%205.png" width="285" />
<img src="preview/unknown%206.png" width="285" />
<img src="preview/unknown%207.png" width="629" />
<img src="preview/unknown%208.png" width="256" />
<img src="preview/unknown%209.png" width="256" />
<img src="preview/unknown%2010.png" width="629" />


**License:** MIT © 2025 Edwin Rafael Sánchez Ruiz (lebard504@gmail.com)