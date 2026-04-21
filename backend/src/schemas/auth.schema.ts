import * as z from "zod";

export const signupSchema = {
  body: z
    .object({
      firstName: z.string().min(3).max(20),
      lastName: z.string().min(3).max(20),
      email: z.email(),
      password: z
        .string()
        .regex(
          /^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$ %^&*-]).{8,}$/,
        ),
      confirmPassword: z.string(),
      age: z.number().min(16),
    })
    .refine(
      (value) => {
        return value.confirmPassword == value.password;
      },
      {
        error: "Password don't match",
        path: ["password", "confirmPassword"],
      },
    ),
};
