import Link from "next/link";

export default function GuestNavigation() {
  return (
    <nav className="flex justify-center items-center gap-4 mt-5 md:mt-0">
      <Link className="font-bold text-sm" href="/login">
        Iniciar Sesión
      </Link>

    </nav>
  );
}
