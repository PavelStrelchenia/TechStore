import { z } from "zod";

const checkoutSchema = z.object({
    email: z
        .string()
        .min(1, "Email is required")
        .email("Invalid email address"),
    phone: z
        .string()
        .min(7, "The phone number must contain at least 7 characters"),
    firstName: z
        .string()
        .min(2, "First name must contain at least 2 characters"),
    lastName: z.string().min(2, "Last name must contain at least 2 characters"),
    address: z.string().min(5, "Address must contain at least 5 characters"),
    city: z.string().min(2, "City must contain at least 2 characters"),
    apartment: z.string().optional(),
    state: z.string().min(2, "State must contain at least 2 characters"),
    postalCode: z
        .string()
        .min(3, "Postal code must contain at least 3 characters"),
    country: z.string().min(1, "Country is required"),
    deliveryMethod: z.enum(["standard", "express"]),
    paymentMethod: z.enum(["card", "cash"]),
});

export type CheckoutFormData = z.infer<typeof checkoutSchema>;

export default checkoutSchema;
