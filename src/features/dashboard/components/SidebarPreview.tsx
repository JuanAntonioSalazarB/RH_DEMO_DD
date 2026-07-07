import { getSidebarItems } from "@/lib/auth/authorization";

interface SidebarPreviewProps {
  roleCode: string | null;
}

/**
 * Component to preview sidebar navigation items based on the user's role code.
 */
export default function SidebarPreview({ roleCode }: SidebarPreviewProps) {
  if (!roleCode) {
    return (
      <aside style={{ padding: "1rem", borderRight: "1px solid #ccc", minWidth: "200px" }}>
        <h3>Sidebar</h3>
        <p style={{ color: "#ff0000" }}>No Navigation Available</p>
      </aside>
    );
  }

  const items = getSidebarItems(roleCode);

  return (
    <aside style={{ padding: "1rem", borderRight: "1px solid #ccc", minWidth: "200px" }}>
      <h3>=====================</h3>
      <h3>Sidebar</h3>
      <h3>=====================</h3>
      <ul style={{ listStyleType: "none", padding: 0 }}>
        {items.map((item, index) => (
          <li key={index} style={{ margin: "0.5rem 0" }}>
            <span style={{ cursor: "pointer", textDecoration: "underline" }}>
              {item.label}
            </span>
          </li>
        ))}
      </ul>
    </aside>
  );
}
