"use client";

import { BrandPanel } from "./BrandPanel";
import LoginForm from "./LoginForm";
import Logo from "@/components/ui/Logo";

export default function LoginPageClient() {
  return (
    <div className="relative w-full h-svh max-h-svh overflow-hidden bg-white">
      <main className="grid h-svh max-h-svh lg:grid-cols-[1.05fr_1fr] overflow-hidden bg-white">
        <BrandPanel />

        <div className="flex flex-col h-svh max-h-svh justify-between overflow-hidden bg-white">
          {/* Top banner with semi-circle (visible only on mobile/tablet) */}
          <div className="relative lg:hidden w-full flex justify-center items-start overflow-hidden h-48 sm:h-52 md:h-56 shrink-0 bg-transparent">
            {/* The blue semi-circle arching down */}
            <div className="absolute top-[-250px] sm:top-[-300px] md:top-[-310px] w-[600px] sm:w-[800px] md:w-[900px] h-[420px] sm:h-[480px] md:h-[500px] bg-primary rounded-full flex items-end justify-center pb-12 sm:pb-14 md:pb-16 shadow-[0_10px_30px_rgba(0,0,0,0.22)]">
              <Logo variant="light" className="h-20 sm:h-24 w-auto" />
            </div>
          </div>

          {/* Form area */}
          <div className="flex flex-1 items-center justify-center px-6 pb-10 sm:px-10">
            <div className="w-full max-w-md">
              <LoginForm />
            </div>
          </div>

          {/* Footer */}
          <footer className="flex flex-col items-center justify-between gap-3 border-t border-slate-100 px-6 py-4 text-xs text-slate-500 sm:flex-row sm:px-10 shrink-0">
            <span>
              © {new Date().getFullYear()} SISREGA. Todos los derechos reservados.
            </span>
          </footer>
        </div>
      </main>
    </div>
  );
}

