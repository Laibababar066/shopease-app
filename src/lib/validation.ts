import { z } from "zod";

const emailSchema = z.string().trim().email("Enter a valid email address.").max(254);

export const registerSchema = z.object({
  name: z.string().trim().min(2, "Enter your full name.").max(80),
  email: emailSchema,
  password: z.string().min(8, "Password must be at least 8 characters.").max(72),
  confirmPassword: z.string().min(1, "Confirm your password."),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords do not match.",
  path: ["confirmPassword"],
});

export const loginSchema = z.object({
  email: emailSchema,
  password: z.string().min(1, "Enter your password.").max(72),
});

export const profileSchema = z.object({
  name: z.string().trim().min(2, "Enter your full name.").max(80),
  email: emailSchema,
  phone: z.string().trim().max(30).optional().default(""),
  address: z.string().trim().max(180).optional().default(""),
  city: z.string().trim().max(80).optional().default(""),
  postalCode: z.string().trim().max(20).optional().default(""),
});

export const passwordChangeSchema = z.object({
  currentPassword: z.string().min(1, "Enter your current password."),
  newPassword: z.string().min(8, "New password must be at least 8 characters.").max(72),
});

export const checkoutSchema = z.object({
  fullName: z.string().trim().min(2, "Enter your full name.").max(80),
  email: emailSchema,
  phone: z.string().trim().regex(/^\+?[0-9 ()-]{7,20}$/, "Enter a valid phone number.")
    .refine((value) => (value.match(/[0-9]/g)?.length ?? 0) >= 7, "Enter a valid phone number."),
  address: z.string().trim().min(5, "Enter your street address.").max(180),
  city: z.string().trim().min(2, "Enter your city.").max(80),
  postalCode: z.string().trim().regex(/^[A-Za-z0-9][A-Za-z0-9 -]{2,11}$/, "Enter a valid postal code."),
  paymentMethod: z.enum(["cash_on_delivery", "demo_card"]),
  items: z.array(z.object({
    productId: z.string().min(1),
    quantity: z.number().int().min(1).max(99),
  })).min(1, "Your cart is empty.").max(50),
});

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Enter your name.").max(80),
  email: emailSchema,
  subject: z.string().trim().min(3, "Enter a subject.").max(120),
  message: z.string().trim().min(10, "Message must be at least 10 characters.").max(2000),
});

export const newsletterSchema = z.object({ email: emailSchema });