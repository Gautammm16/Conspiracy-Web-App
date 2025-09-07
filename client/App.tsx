import "./global.css";

import { Toaster } from "@/components/ui/toaster";
import { createRoot } from "react-dom/client";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import NotFound from "./pages/NotFound";
import Layout from "./layout/Layout";
import Home from "./pages/Home.jsx";
import WikiPage from "./pages/wiki.jsx";
import ForumPage from "./pages/forum.jsx";
import PricingPage from "./pages/pricing.jsx";
import DonatePage from "./pages/donate.jsx";
import AccountPage from "./pages/account.jsx";
import CreatorsPage from "./pages/creators.jsx";
import WikiArticle from "./pages/WikiArticle.jsx";
import PageShell from "./layout/PageShell.jsx";
import Dashboard from "./pages/dashboard.jsx";
import ThreadPage from "./pages/thread.jsx";
import PrivateForumsPage from "./pages/private-forums.jsx";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route
            path="/"
            element={(
              <Layout>
                <PageShell>
                  <Home />
                </PageShell>
              </Layout>
            )}
          />
          <Route path="/wiki" element={<PageShell><WikiPage /></PageShell>} />
          <Route path="/wiki/page/:id" element={<PageShell><WikiArticle /></PageShell>} />
          <Route path="/forum" element={<PageShell><ForumPage /></PageShell>} />
          <Route path="/thread/:id" element={<PageShell><ThreadPage /></PageShell>} />
          <Route path="/pricing" element={<PageShell><PricingPage /></PageShell>} />
          <Route path="/private-forums" element={<PageShell><PrivateForumsPage /></PageShell>} />
          <Route path="/donate" element={<PageShell><DonatePage /></PageShell>} />
          <Route path="/account" element={<PageShell><AccountPage /></PageShell>} />
          <Route path="/creators" element={<PageShell><CreatorsPage /></PageShell>} />
          <Route path="/dashboard" element={<PageShell><Dashboard /></PageShell>} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

createRoot(document.getElementById("root")!).render(<App />);
