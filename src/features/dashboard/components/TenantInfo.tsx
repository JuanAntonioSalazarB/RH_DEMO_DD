import { TenantDto } from "@/lib/auth/user-context.dto";

interface TenantInfoProps {
  tenant: TenantDto | null;
}

/**
 * Component to display current tenant/organization details.
 */
export default function TenantInfo({ tenant }: TenantInfoProps) {
  if (!tenant) {
    return (
      <section style={{ margin: "1rem 0", padding: "1rem", border: "1px solid #ffcccc", color: "#cc0000" }}>
        <h3>Organization Information</h3>
        <p>You don&apos;t belong to any organization.</p>
      </section>
    );
  }

  return (
    <section style={{ margin: "1rem 0", padding: "1rem", border: "1px solid #eee" }}>
      <h3>Organization Information</h3>
      <p><strong>Tenant:</strong> {tenant.name}</p>
      <p><strong>Slug:</strong> {tenant.slug}</p>
      <p><strong>Estado:</strong> {tenant.status}</p>
      <p><strong>Tenant ID:</strong> {tenant.id}</p>
      {tenant.logoUrl && (
        <p><strong>Logo URL:</strong> {tenant.logoUrl}</p>
      )}
    </section>
  );
}
