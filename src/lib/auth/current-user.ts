import { userRepository } from "../repositories/user.repository";
import { memberRepository } from "../repositories/member.repository";
import { UserContextDto, mapToUserContextDto } from "./user-context.dto";
import { getServerSession } from "./auth-server";

/**
 * Service to fetch the context of the currently authenticated user.
 * This helper is the single source of truth for auth user context.
 *
 * @returns The UserContextDto if authenticated, or null if no session exists.
 */
export async function getCurrentUserContext(): Promise<UserContextDto | null> {
  const sessionData = await getServerSession();
  if (!sessionData?.user?.id) {
    return null;
  }

  // OPTIMIZATION: Query user profile and member context in parallel using Promise.all
  // to avoid a sequential database query waterfall, cutting latency by ~50%.
  const [dbUser, membership] = await Promise.all([
    userRepository.findById(sessionData.user.id),
    memberRepository.findContext(sessionData.user.id),
  ]);

  if (!dbUser) {
    return null;
  }

  // Map to a decoupled Data Transfer Object
  return mapToUserContextDto(dbUser, membership);
}
