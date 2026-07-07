import { relations } from "drizzle-orm";
import { pgTable, uuid, text, varchar, timestamp, pgEnum } from "drizzle-orm/pg-core";
import { roles } from "./role-schema";
import { tenantMembers } from "./tenant-member-schema";

// 1. Enums
// pgEnum is used here as it creates a native PostgreSQL enum type,
// ensuring strict validation and optimal storage for a static set of states.
export const tenantStatusEnum = pgEnum("tenant_status", ["pending", "active", "suspended", "inactive"]);

// 2. Tabla & 3. Índices
export const tenants = pgTable(
  "tenants",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    name: text("name").notNull(),
    // slug is used for routing (e.g. app.com/tenant-slug), indexing is automatic via .unique()
    slug: varchar("slug", { length: 255 }).notNull().unique(),
    // logoUrl is nullable and handles CDN/S3 branding urls; cheap to add in Sprint 1 to avoid future migrations
    logoUrl: text("logo_url"),
    status: tenantStatusEnum("status").default("pending").notNull(),
    createdAt: timestamp("created_at", { mode: "date" }).defaultNow().notNull(),
    updatedAt: timestamp("updated_at", { mode: "date" })
      .defaultNow()
      .$onUpdate(() => new Date())
      .notNull(),
  }
);

// 4. Relaciones
export const tenantsRelations = relations(tenants, ({ many }) => ({
  roles: many(roles),
  tenantMembers: many(tenantMembers),
}));

// 5. Tipos inferidos
export type Tenant = typeof tenants.$inferSelect;
export type NewTenant = typeof tenants.$inferInsert;
