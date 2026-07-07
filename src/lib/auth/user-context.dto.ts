import { Tenant, Role, TenantMember } from "@/src/db/schema";
import { TenantStatus } from "@/src/shared/types";

export interface UserDto {
  id: string;
  name: string;
  email: string;
  image?: string | null;
}

export interface TenantDto {
  id: string;
  name: string;
  slug: string;
  status: TenantStatus;
  logoUrl?: string | null;
}

export interface RoleDto {
  id: string;
  code: string;
  name: string;
  isSystem: boolean;
}

export interface MemberDto {
  id: string;
  isActive: boolean;
}

/**
 * Clean data transfer object representing the authenticated user context.
 * Decouples the UI layer from database-specific entities.
 */
export interface UserContextDto {
  user: UserDto;
  member: MemberDto | null;
  tenant: TenantDto | null;
  role: RoleDto | null;
}

/**
 * Maps database entities to a UserContextDto DTO.
 */
export function mapToUserContextDto(
  user: { id: string; name: string; email: string; image?: string | null },
  membership?: {
    member: TenantMember;
    tenant: Tenant;
    role: Role;
  } | null
): UserContextDto {
  return {
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      image: user.image,
    },
    member: membership?.member
      ? {
          id: membership.member.id,
          isActive: membership.member.isActive,
        }
      : null,
    tenant: membership?.tenant
      ? {
          id: membership.tenant.id,
          name: membership.tenant.name,
          slug: membership.tenant.slug,
          status: membership.tenant.status as TenantStatus,
          logoUrl: membership.tenant.logoUrl,
        }
      : null,
    role: membership?.role
      ? {
          id: membership.role.id,
          code: membership.role.code,
          name: membership.role.name,
          isSystem: membership.role.isSystem,
        }
      : null,
  };
}
