import * as z from "zod"

export const formSchema = z.object({
    username: z.string().min(3, "Minimum 3 characters").max(30, "Maximum, 30 characters").nonempty(),
    email: z.email().min(4, "Min 4 characters").max(40, "MAximum 40 characters").nonempty(),
  
    password: z
    .string()
    .min(8, "Password must be at least 8 characters")
    .max(50, "Password must be at most 50 characters")
    .regex(/[A-Z]/, "Password must contain at least 1 uppercase letter")
    .regex(/[a-z]/, "Password must contain at least 1 lowercase letter")
    .regex(/[0-9]/, "Password must contain at least 1 number")
    .regex(/[^A-Za-z0-9]/, "Password must contain at least 1 special character")
    .nonempty("Password is required"),

    dob: z
    .string()
    .nonempty("Date of birth is required")
});


   