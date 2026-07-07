import { SidebarItem, RoleCode } from "@/src/shared/types";

/**
 * Centralized mapping of navigation menus by role code.
 * Structured with rich objects to allow nested children, icons, and specific permissions.
 */
export const SIDEBAR_ITEMS_BY_ROLE: Record<RoleCode, SidebarItem[]> = {
  administrator: [
    { label: "Dashboard", href: "/dashboard", icon: "layout-dashboard", permission: "view:dashboard" },
    { label: "Employees", href: "/dashboard/employees", icon: "users", permission: "manage:employees" },
    { label: "Clients", href: "/dashboard/clients", icon: "briefcase", permission: "manage:clients" },
    { label: "Projects", href: "/dashboard/projects", icon: "folder", permission: "manage:projects" },
    { label: "Time Entries", href: "/dashboard/time-entries", icon: "clock", permission: "manage:time-entries" },
    { label: "Reports", href: "/dashboard/reports", icon: "bar-chart", permission: "view:reports" },
    { label: "Settings", href: "/dashboard/settings", icon: "settings", permission: "manage:settings" },
  ],
  supervisor: [
    { label: "Dashboard", href: "/dashboard", icon: "layout-dashboard", permission: "view:dashboard" },
    { label: "My Team", href: "/dashboard/my-team", icon: "users", permission: "view:team" },
    { label: "Time Entries", href: "/dashboard/time-entries", icon: "clock", permission: "manage:time-entries" },
    { label: "Reports", href: "/dashboard/reports", icon: "bar-chart", permission: "view:reports" },
  ],
  employee: [
    { label: "Dashboard", href: "/dashboard", icon: "layout-dashboard", permission: "view:dashboard" },
    { label: "My Hours", href: "/dashboard/my-hours", icon: "clock", permission: "view:own-hours" },
    { label: "My Profile", href: "/dashboard/my-profile", icon: "user", permission: "view:profile" },
  ],
};

/**
 * Centralized mapping of fine-grained permissions by role.
 * This decouples authorization rules from navigation/sidebar layout rules,
 * enabling O(1) permission validation for any backend API or UI page.
 */
export const PERMISSIONS_BY_ROLE: Record<RoleCode, string[]> = {
  administrator: [
    "view:dashboard",
    "manage:employees",
    "manage:clients",
    "manage:projects",
    "manage:time-entries",
    "view:reports",
    "manage:settings",
  ],
  supervisor: [
    "view:dashboard",
    "view:team",
    "manage:time-entries",
    "view:reports",
  ],
  employee: [
    "view:dashboard",
    "view:own-hours",
    "view:profile",
  ],
};

/**
 * Resolves the allowed navigation sidebar menu items for a given role code.
 *
 * @param roleCode The unique role code (case-insensitive)
 * @returns A list of fully-typed SidebarItem items.
 */
export function getSidebarItems(roleCode: string): SidebarItem[] {
  const normalizedCode = roleCode.toLowerCase() as RoleCode;
  return SIDEBAR_ITEMS_BY_ROLE[normalizedCode] || [];
}

/**
 * Centralized policy checks for fine-grained authorization (Permissions & Role Helper wrappers).
 */
export const AuthorizationPolicy = {
  hasPermission(roleCode: string, permission: string): boolean {
    const normalizedCode = roleCode.toLowerCase() as RoleCode;
    const permissions = PERMISSIONS_BY_ROLE[normalizedCode] || [];
    return permissions.includes(permission);
  },

  canManageEmployees(roleCode: string): boolean {
    return this.hasPermission(roleCode, "manage:employees");
  },

  canApproveTimesheets(roleCode: string): boolean {
    return (
      this.hasPermission(roleCode, "approve:timesheets") ||
      this.isAdministrator(roleCode) ||
      this.isSupervisor(roleCode)
    );
  },

  canGenerateReports(roleCode: string): boolean {
    return this.hasPermission(roleCode, "view:reports");
  },

  isAdministrator(roleCode: string): boolean {
    return roleCode.toLowerCase() === "administrator";
  },

  isSupervisor(roleCode: string): boolean {
    return roleCode.toLowerCase() === "supervisor";
  },

  isEmployee(roleCode: string): boolean {
    return roleCode.toLowerCase() === "employee";
  },
};
export const { hasPermission, canManageEmployees, canApproveTimesheets, canGenerateReports, isAdministrator, isSupervisor, isEmployee } = AuthorizationPolicy;
