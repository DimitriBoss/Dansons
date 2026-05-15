import * as z from "zod";

export const registerSchema = z.object({
  firstName: z
    .string()
    .min(2, "Le nom doit comporter au moins 2 caractères")
    .transform((str) => str.trim()),
  lastName: z
    .string()
    .min(2, "Le prénom doit comporter au moins 2 caractères")
    .transform((str) => str.trim()),
  email: z.email("Adresse email invalide").transform((str) => str.trim()),
  password: z
    .string()
    .min(1, "Mot de passe requis")
    .regex(
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
      "Le mot de passe doit comporter au moins 8 caractères et doit inclure une lettre majuscule, une lettre minuscule, un chiffre et un caractère spécial",
    ),
  role: z.enum(["CLIENT", "ADMIN", "PROFESSOR"]).default("CLIENT"),
});

export const loginSchema = z.object({
  email: z.email("Adresse email invalide").transform((str) => str.trim()),
  password: z
    .string()
    .min(1, "Mot de passe requis")
    .regex(
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
      "Le mot de passe doit comporter au moins 8 caractères et doit inclure une lettre majuscule, une lettre minuscule, un chiffre et un caractère spécial",
    ),
});

export type RegisterType = z.infer<typeof registerSchema>;
export type loginType = z.infer<typeof loginSchema>;
