import ForgotPasswordForm from "@/src/features/auth/components/ForgotPasswordForm";
import Heading from "@/src/shared/components/typography/Heading";
import Link from "next/link";

export default function page() {
  return (
    <>
      <Heading>Recupera tu acceso</Heading>
      <ForgotPasswordForm />

      <nav className="mt-20 flex justify-between">
        <Link href={"/login"} className="font-bold">
          Iniciar sesion
        </Link>

      </nav>
    </>
  );
}
