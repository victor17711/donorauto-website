import { z } from "zod";

export const contactSchema = z.object({
  firstName: z
      .string()
      .min(1, { message: "First name is required" })
      .max(50, { message: "First name must be at most 50 characters" }),

  lastName: z
      .string()
      .min(1, { message: "Last name is required" })
      .max(50, { message: "Last name must be at most 50 characters" }),

  email: z
      .string()
      .min(1, { message: "Email is required" })
      .email({ message: "Invalid email format" })
      .max(100, { message: "Email must be at most 100 characters" }),

  phone: z
      .string()
      .min(1, { message: "Phone number is required" })
      .max(15, { message: "Phone number must be at most 15 characters" })
      .regex(/^\+?[1-9]\d{1,14}$/, { message: "Invalid phone number format" }),

  message: z
      .string()
      .min(1, { message: "Message is required" })
      .max(500, { message: "Message must be at most 500 characters" }),

  terms: z
      .boolean({ message: "You must agree to the terms and conditions"})
      .refine(value => value, "You must agree to the terms and conditions"),
});

