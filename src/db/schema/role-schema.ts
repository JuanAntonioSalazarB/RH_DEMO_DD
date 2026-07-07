import { relations } from "drizzle-orm";
import { pgTable, uuid, text, varchar, boolean, timestamp, unique } from "drizzle-orm/pg-core";
import { tenants } from "./tenant-schema";
import { tenantMembers } from "./tenant-member-schema";

// 1. Enums (Ninguno requerido para Roles en este sprint)

// 2. Tabla & 3. Índices
export const roles = pgTable(
  "roles",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    tenantId: uuid("tenant_id")
      .notNull()
      .references(() => tenants.id, { onDelete: "cascade" }),
    // code is defined as a varchar instead of an enum because future sprints
    // will support tenant-custom roles, which requires dynamic code naming.
    code: varchar("code", { length: 50 }).notNull(),
    name: text("name").notNull(),
    description: text("description"),
    // isSystem prevents default system-defined roles from being modified or deleted.
    isSystem: boolean("is_system").default(false).notNull(),
    createdAt: timestamp("created_at", { mode: "date" }).defaultNow().notNull(),
    updatedAt: timestamp("updated_at", { mode: "date" })
      .defaultNow()
      .$onUpdate(() => new Date())
      .notNull(),
  },
  (table) => [
    // Compound unique constraint enforces that role codes are unique within a single tenant.
    // This automatically generates a B-Tree index on (tenant_id, code). Since tenant_id
    // is the leading column, PostgreSQL can use it to filter by tenant_id alone.
    // A separate index on tenant_id is omitted here to prevent index redundancy and write overhead.
    unique("roles_tenant_id_code_key").on(table.tenantId, table.code),
  ]
);

// 4. Relaciones
export const rolesRelations = relations(roles, ({ one, many }) => ({
  tenant: one(tenants, {
    fields: [roles.tenantId],
    references: [tenants.id],
  }),
  tenantMembers: many(tenantMembers),
}));

// 5. Tipos inferidos
export type Role = typeof roles.$inferSelect;
export type NewRole = typeof roles.$inferInsert;
