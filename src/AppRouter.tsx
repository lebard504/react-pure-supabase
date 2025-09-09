import { Route, Routes, Navigate } from "react-router-dom";
import App from "./App";
import {
  LoginPage,
  DashboardPage,
  AccountsPage,
  CategoriesPage,
  TransactionsPage,
  PageNotFound,
} from "./views";
import { ROUTES } from "./routes";
import RequireAuth from "./lib/RequireAuth";

const AppRouter = (
  <Routes>
    <Route path={ROUTES.login.base.slice(1)} element={<LoginPage />} />
    <Route path="/" element={<App />}>
      <Route index element={<Navigate to={ROUTES.dashboard.base.slice(1)} replace />} />
      <Route
        path={ROUTES.dashboard.base.slice(1)}
        element={
          <RequireAuth>
            <DashboardPage />
          </RequireAuth>
        }
      />
      <Route
        path={ROUTES.movements.base.slice(1)}
        element={
          <RequireAuth>
            <TransactionsPage />
          </RequireAuth>
        }
      />
      <Route
        path={ROUTES.accounts.base.slice(1)}
        element={
          <RequireAuth>
            <AccountsPage />
          </RequireAuth>
        }
      />
      <Route
        path={ROUTES.categories.base.slice(1)}
        element={
          <RequireAuth>
            <CategoriesPage />
          </RequireAuth>
        }
      />
      <Route path="*" element={<PageNotFound />} />
    </Route>
  </Routes>
);

export default AppRouter;