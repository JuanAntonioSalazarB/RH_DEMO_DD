interface DashboardHeaderProps {
  title?: string;
}

/**
 * Renders the main header for the dashboard page.
 */
export default function DashboardHeader({ title = "Dashboard" }: DashboardHeaderProps) {
  return (
    <header style={{ borderBottom: "1px solid #ccc", paddingBottom: "1rem", marginBottom: "2rem" }}>
      <h1>{title}</h1>
    </header>
  );
}
