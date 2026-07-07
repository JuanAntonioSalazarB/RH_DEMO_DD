import { auth } from "@/lib/auth/auth";

export type User = typeof auth.$Infer.Session.user;
