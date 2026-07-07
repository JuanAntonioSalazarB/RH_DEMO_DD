import { db } from "@/src/db";
import { tenantMembers, tenants, roles } from "@/src/db/schema";
import { eq, desc } from "drizzle-orm";

export interface MembershipQueryResult {
  member: typeof tenantMembers.$inferSelect;
  tenant: typeof tenants.$inferSelect;
  role: typeof roles.$inferSelect;
}

export interface IMemberRepository {
  findContext(userId: string): Promise<MembershipQueryResult | undefined>;
  findByUserId(userId: string): Promise<typeof tenantMembers.$inferSelect[]>;
}

/**
 * Repository handling database operations for tenant memberships (members).
 */
export class MemberRepository implements IMemberRepository {
  /**
   * Retrieves the active tenant context (member, tenant, and role) for a user in a single join query.
   */
  async findContext(userId: string): Promise<MembershipQueryResult | undefined> {
    return await db
      .select({
        member: tenantMembers,
        tenant: tenants,
        role: roles,
      })
      .from(tenantMembers)
      .innerJoin(tenants, eq(tenantMembers.tenantId, tenants.id))
      .innerJoin(roles, eq(tenantMembers.roleId, roles.id))
      .where(eq(tenantMembers.userId, userId))
      // BUGFIX: Prioritize active memberships. If a user has both active and inactive memberships,
      // ordering by isActive DESC ensures the active context is returned by the limit(1) clause.
      .orderBy(desc(tenantMembers.isActive))
      .limit(1)
      .then((res) => res[0]);
  }

  /**
   * Retrieves all membership records associated with a user ID.
   */
  async findByUserId(userId: string) {
    return await db.query.tenantMembers.findMany({
      where: eq(tenantMembers.userId, userId),
    });
  }
}

export const memberRepository = new MemberRepository();
