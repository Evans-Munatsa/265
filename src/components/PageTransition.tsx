import { ViewTransition } from "react";

// Soft fade-and-lift between pages (home ↔ privacy). Runs on <Link> navigations only;
// "none" for everything else so unrelated updates never animate. Styles live in globals.css.
export function PageTransition({ children }: { children: React.ReactNode }) {
  return (
    <ViewTransition enter="page-enter" exit="page-exit" default="none">
      {children}
    </ViewTransition>
  );
}
