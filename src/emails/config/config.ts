export const emailConfig = {
  from: {
    verification: "Resend <onboarding@resend.dev>",
    passwordReset: "Resend <onboarding@resend.dev>",
    default: "Resend <onboarding@resend.dev>",
  },
  tokenExpiration: "1 hora",
} as const;
