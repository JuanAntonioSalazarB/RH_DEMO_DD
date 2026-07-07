export type RoleCode = "administrator" | "supervisor" | "employee";

export type TenantStatus = "pending" | "active" | "suspended" | "inactive";

/**
 * Interface representing a rich sidebar item layout for authorization and routing.
 */
export interface SidebarItem {
  label: string;
  href: string;
  icon?: string | null;
  permission?: string | null;
  children?: SidebarItem[] | null;
  hidden?: boolean;
  disabled?: boolean;
}

/**
 * Standardized structure for API Responses.
 */
export interface ApiResponse<T = unknown> {
  success: string;
  error: string;
  data?: T;
}

/**
 * Standardized structure for Pagination parameters.
 */
export interface Pagination {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export type SortDirection = "asc" | "desc";
