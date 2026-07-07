"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import Logo from "@/components/ui/Logo";

export default function AuthLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const pathname = usePathname();
  const isLoginPage = pathname === "/auth/login";

  if (isLoginPage) {
    return <>{children}</>;
  }

  return (
    <>
      <div className="flex justify-center pt-10">
        <Link href="/" className="w-48 flex justify-center">
          <Logo className="h-16 w-auto" />
        </Link>
      </div>
      <main className="max-w-2xl mx-auto py-16 px-5">{children}</main>
    </>
  );
}

