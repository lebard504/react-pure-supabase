import "./i18n";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Flowbite } from "flowbite-react";

import AppRouter from "./AppRouter";
import "./index.css";

const queryClient = new QueryClient();

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <Flowbite>
        <BrowserRouter>
          {AppRouter}
        </BrowserRouter>
      </Flowbite>
    </QueryClientProvider>
  </StrictMode>
);