import { db } from "@/src/db";
import { users } from "@/src/db/schema";
import { eq } from "drizzle-orm";

export interface IUserRepository {
  findById(id: string): Promise<typeof users.$inferSelect | undefined>;
  findByEmail(email: string): Promise<typeof users.$inferSelect | undefined>;
}

/**
 * Repository handling database operations for the Users table.
 */
export class UserRepository implements IUserRepository {
  async findById(id: string) {
    return await db.query.users.findFirst({
      where: eq(users.id, id),
    });
  }

  async findByEmail(email: string) {
    return await db.query.users.findFirst({
      where: eq(users.email, email),
    });
  }
}

export const userRepository = new UserRepository();
