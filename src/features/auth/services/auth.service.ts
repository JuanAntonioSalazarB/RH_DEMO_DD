import { auth } from "@/lib/auth/auth";
import {
  ForgotPasswordInput,
  SetPasswordInput,
  SignInInput,
  SignUpInput,
} from "../schemas/auth.schema";
import { authRepository, IAuthRepository } from "./auth.repository";
import { APIError } from "better-auth";
import { headers } from "next/headers";

class AuthService {
  constructor(private authRepository: IAuthRepository) {}

  async register(credentials: SignUpInput) {
    const { name, email, password } = credentials;

    // Check if user exists to provide immediate user feedback
    const user = await this.authRepository.userExists(email);
    if (user) {
      return {
        error: "El usuario ya existe",
        success: "",
      };
    }

    try {
      // Handle the registration. A try-catch block is required to prevent unhandled database
      // exceptions (e.g. unique constraint race conditions) from crashing Server Actions as 500 errors.
      await auth.api.signUpEmail({
        body: {
          name,
          email,
          password,
          callbackURL: "/dashboard",
        },
        headers: await headers(),
      });

      return {
        error: "",
        success:
          "Cuenta creada exitosamente, revisa tu correo para verificar tu cuenta",
      };
    } catch (error) {
      if (error instanceof APIError) {
        return {
          error: error.message || "Error al registrar la cuenta",
          success: "",
        };
      }
      return {
        error: "Error interno del servidor al registrar la cuenta",
        success: "",
      };
    }
  }

  async login(credentials: SignInInput) {
    const { email, password } = credentials;

    // Check if user exists (generic error message prevents user enumeration)
    const user = await this.authRepository.userExists(email);
    if (!user) {
      return {
        error: "Email o contraseña incorrectos",
        success: "",
      };
    }

    try {
      await auth.api.signInEmail({
        body: {
          email,
          password,
          callbackURL: "/dashboard",
        },
        headers: await headers(),
      });
      return {
        error: "",
        success: "Sesión iniciada correctamente",
      };
    } catch (error) {
      if (error instanceof APIError) {
        const messages: Record<number, string> = {
          401: "Email o contraseña incorrectos",
          403: "Cuenta no verificada, por favor revisa tu bandeja de entrada",
        };

        const errorMessage = messages[error.statusCode];
        if (errorMessage) {
          return {
            error: errorMessage,
            success: "",
          };
        }
      }
      return {
        error: "Error interno del servidor al iniciar sesión",
        success: "",
      };
    }
  }

  async requestPasswordReset(input: ForgotPasswordInput) {
    const user = await this.authRepository.userExists(input.email);

    // SECURITY COMPLIANCE (OWASP): Prevent User Enumeration.
    // We return a success status message even if the user does not exist in our database.
    // This stops attackers from validating which emails are registered on the platform.
    if (!user) {
      return {
        error: "",
        success: "Si el correo está registrado, recibirás un mensaje con instrucciones para restablecer tu contraseña.",
      };
    }

    const { email } = input;
    await auth.api.requestPasswordReset({
      body: {
        email,
      },
    });

    return {
      error: "",
      success: "Si el correo está registrado, recibirás un mensaje con instrucciones para restablecer tu contraseña.",
    };
  }

  async confirmPasswordReset(input: SetPasswordInput, token: string) {
    const { newPassword } = input;
    try {
      await auth.api.resetPassword({
        body: {
          newPassword,
          token,
        },
      });
      return {
        error: "",
        success: "Password restablecido",
      };
    } catch (error) {
      if (error instanceof APIError) {
        return {
          error: "Token no valido",
          success: "",
        };
      }
    }

    return {
      error: "",
      success: "",
    };
  }
}

export const authService = new AuthService(authRepository);
