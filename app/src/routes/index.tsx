import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  beforeLoad: async () => {
    throw redirect({ to: "/assets" });
  },
  component: Dashboard,
});

function Dashboard() {
  return <div>dashboard page</div>;
}
