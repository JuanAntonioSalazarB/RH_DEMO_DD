import z from "zod";

export const BaseAuthSchema = z.object({
  name: z.string().trim().min(1, { error: "Nombre obligatorio" }),
  email: z.email({ message: "E-mail no es valido" }),
  password: z.string().trim().min(8, { error: "Minimo 8 caracteres" }),
  passwordConfirmation: z
    .string()
    .trim()
    .min(1, { error: "No puede ir vacio" }),
  newPassword: z.string().trim().min(8, { error: "Minimo 8 caracteres" }),
});

export const SignUpSchema = BaseAuthSchema.pick({
  name: true,
  email: true,
  password: true,
  passwordConfirmation: true,
}).refine((data) => data.password === data.passwordConfirmation, {
  message: "La contraseña no coincide",
  path: ["passwordConfirmation"],
});

export const SignInSchema = BaseAuthSchema.pick({
  email: true,
}).extend({
  password: z
    .string()
    .trim()
    .min(1, { error: "El password no puede ir vacio" }),
});

export const ForgotPasswordSchema = BaseAuthSchema.pick({
  email: true,
});

export const SetPasswordSchema = BaseAuthSchema.pick({
  newPassword: true,
  passwordConfirmation: true,
}).refine((data) => data.newPassword === data.passwordConfirmation, {
  message: "La contraseña no coincide",
  path: ["passwordConfirmation"],
});

export type SignUpInput = z.infer<typeof SignUpSchema>;
export type SignInInput = z.infer<typeof SignInSchema>;
export type ForgotPasswordInput = z.infer<typeof ForgotPasswordSchema>;
export type SetPasswordInput = z.infer<typeof SetPasswordSchema>;
