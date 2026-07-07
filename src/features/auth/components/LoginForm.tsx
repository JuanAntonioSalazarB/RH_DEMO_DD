"use client";

import { useRouter } from "next/navigation";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Mail, Lock } from "lucide-react";
import { toast } from "react-hot-toast";

import {
  Form,
  FormLabel,
  FormInput,
  FormSubmit,
  FormError,
} from "@/components/forms";

import Heading from "@/components/typography/Heading";
import Text from "@/components/typography/Text";

import { SignInInput, SignInSchema } from "../schemas/auth.schema";
import { signInAction } from "../actions/auth-actions";

export default function LoginForm() {
  const router = useRouter();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<SignInInput>({
    resolver: zodResolver(SignInSchema),
    mode: "onSubmit",
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const onSubmit = async (data: SignInInput) => {
    try {
      const { error, success } = await signInAction(data);

      if (error) {
        toast.error(error);
        return;
      }

      toast.success(success);
      router.push("/dashboard");
    } catch {
      toast.error("Ha ocurrido un error inesperado.");
    }
  };

  return (
    <div className="flex w-full flex-col gap-4 mt-10">
      <header className="flex flex-col gap-4">
        <Heading
          level={1}
          uppercase={false}
          weight="semibold"
          className="text-2xl tracking-tight text-brand-fg"
        >
          Inicia sesión en tu cuenta
        </Heading>

        <Text className="text-sm !text-black">
          Te damos la bienvenida de nuevo. Ingresa tus credenciales para acceder
          a tu espacio de trabajo y registrar tus horas.
        </Text>
      </header>

      <Form
        onSubmit={handleSubmit(onSubmit)}
        className="-mt-2 space-y-5"
        noValidate
      >
        <div className="space-y-1.5">
          <FormLabel htmlFor="email">
            Correo electrónico
          </FormLabel>

          <FormInput
            id="email"
            type="email"
            placeholder="ejemplo@sisrega.com"
            icon={Mail}
            autoComplete="email"
            autoFocus
            disabled={isSubmitting}
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? "email-error" : undefined}
            {...register("email")}
          />

          {errors.email && (
            <FormError>
              {errors.email.message}
            </FormError>
          )}
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between">
            <FormLabel htmlFor="password">
              Contraseña
            </FormLabel>

            <Link
              href="/login/forgot-password"
              className="text-xs font-medium text-primary transition-colors hover:underline focus:outline-none focus:ring-2 focus:ring-primary/30 rounded-sm"
            >
              ¿Olvidaste tu contraseña?
            </Link>
          </div>

          <FormInput
            id="password"
            type="password"
            placeholder="Ingresa tu contraseña"
            icon={Lock}
            autoComplete="current-password"
            disabled={isSubmitting}
            aria-invalid={!!errors.password}
            aria-describedby={errors.password ? "password-error" : undefined}
            {...register("password")}
          />

          {errors.password && (
            <FormError>
              {errors.password.message}
            </FormError>
          )}
        </div>

        <FormSubmit
          isLoading={isSubmitting}
          disabled={isSubmitting}
          className="w-full"
        >
          Iniciar sesión
        </FormSubmit>
      </Form>
    </div>
  );
}