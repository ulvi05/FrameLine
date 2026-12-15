import { z } from "zod";

export const loginSchema = z.object({
  email: z.email("Enter a valid email"),
  password: z.string().min(1, "Password is required"),
});

export type LoginValues = z.infer<typeof loginSchema>;

export const registerSchema = z
  .object({
    username: z.string().trim().min(3, "Username must be at least 3 characters"),
    email: z.email("Enter a valid email"),
    password: z
      .string()
      .regex(
        /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/,
        "At least 8 characters, with at least one letter and one number"
      ),
    cpassword: z.string(),
  })
  .refine((values) => values.password === values.cpassword, {
    error: "Passwords must match",
    path: ["cpassword"],
  });

export type RegisterValues = z.infer<typeof registerSchema>;
