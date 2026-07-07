import { RoleDto, MemberDto } from "@/lib/auth/user-context.dto";

interface RoleInfoProps {
  role: RoleDto | null;
  member: MemberDto | null;
}

/**
 * Component to display the active member record and role.
 */
export default function RoleInfo({ role, member }: RoleInfoProps) {
  if (!role || !member) {
    return (
      <section style={{ margin: "1rem 0", padding: "1rem", border: "1px solid #ffcccc", color: "#cc0000" }}>
        <h3>Role & Membership</h3>
        <p>No role or active membership found.</p>
      </section>
    );
  }

  return (
    <section style={{ margin: "1rem 0", padding: "1rem", border: "1px solid #eee" }}>
      <h3>Role & Membership</h3>
      <p><strong>Rol:</strong> {role.name} ({role.code})</p>
      <p><strong>Member ID:</strong> {member.id}</p>
      <p><strong>Estado de Membresía:</strong> {member.isActive ? "Active" : "Inactive"}</p>
    </section>
  );
}
