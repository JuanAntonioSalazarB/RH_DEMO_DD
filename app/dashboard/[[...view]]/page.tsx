import { getCurrentUserContext } from "@/lib/auth/current-user";
import { redirect } from "next/navigation";
import DashboardHeader from "@/src/features/dashboard/components/DashboardHeader";
import TenantInfo from "@/src/features/dashboard/components/TenantInfo";
import DashboardClient from "@/src/features/dashboard/components/DashboardClient";

/**
 * Dashboard root page. Uses Server Side rendering to pull user context,
 * evaluate permissions, and render the premium dashboard client view.
 */
export default async function DashboardPage() {
  // Retrieve the complete authenticated context from the core context service (uses DTOs)
  const context = await getCurrentUserContext();

  // If the user has no session, redirect to login page immediately
  if (!context) {
    redirect("/auth/login");
  }

  const { user, member, tenant, role } = context;

  // Rule: If user doesn't belong to any organization, display message without 500 error
  if (!member || !tenant) {
    return (
      <div style={{ padding: "2rem", fontFamily: "sans-serif" }}>
        <DashboardHeader title="Access Denied" />
        <p>You don&apos;t belong to any organization.</p>
      </div>
    );
  }

  // Rule: If the user belongs to an organization but has no role, display appropriate message
  if (!role) {
    return (
      <div style={{ padding: "2rem", fontFamily: "sans-serif" }}>
        <DashboardHeader title="Access Denied" />
        <TenantInfo tenant={tenant} />
        <p style={{ color: "#cc0000" }}>No role assigned to your account in this organization.</p>
      </div>
    );
  }

  return (
    <DashboardClient 
      user={user}
      tenant={tenant}
      role={role}
      member={member}
    />
  );
}
