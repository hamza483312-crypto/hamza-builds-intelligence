import { createFileRoute, redirect } from "@tanstack/react-router";

// The portfolio is a plain HTML/CSS/JS site in public/portfolio (see AGENTS.md).
// The home route only forwards visitors to it.
export const Route = createFileRoute("/")({
  beforeLoad: () => {
    throw redirect({ href: "/portfolio/index.html", reloadDocument: true });
  },
});
