import { UserDto } from "@/lib/auth/user-context.dto";

interface UserInfoProps {
  user: UserDto;
}

/**
 * Component to display basic authenticated user profile information.
 */
export default function UserInfo({ user }: UserInfoProps) {
  return (
    <section style={{ margin: "1rem 0", padding: "1rem", border: "1px solid #eee" }}>
      <h3>User Profile</h3>
      <p><strong>Usuario:</strong> {user.name}</p>
      <p><strong>Email:</strong> {user.email}</p>
      <p><strong>User ID:</strong> {user.id}</p>
    </section>
  );
}
