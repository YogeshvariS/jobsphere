import { z } from "zod";
import { UserRole } from "../types/user.types";

export const registerSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Enter at least two characters for your name."),

  email: z.string().trim().toLowerCase().email("Enter a valid email address."),

  password: z
    .string()
    .min(8, "Use at least eight characters for your password.")
    .refine(
      (value) => new TextEncoder().encode(value).length <= 72,
      "Password must fit within 72 bytes.",
    ),

  role: z.nativeEnum(UserRole),
});

export type RegisterSchemaType = z.infer<typeof registerSchema>;
