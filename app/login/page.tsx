import LoginPageClient from "@/src/features/auth/components/LoginPageClient";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Iniciar Sesión",
  description: "Inicia sesión en tu cuenta de SISREGA para registrar tu asistencia y gestionar tus actividades.",
};

export default function LoginPage() {
  return <LoginPageClient />;
}

