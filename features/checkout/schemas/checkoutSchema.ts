import { z } from "zod";

const checkoutSchema = z
    .object({
        email: z
            .string()
            .min(1, "Email is required")
            .email("Invalid email address"),
        phone: z
            .string()
            .min(1, "Phone number is required")
            .regex(
                /^\+?[0-9()\s-]+$/,
                "Phone number can contain only digits and + ( ) -",
            )
            .refine((value) => {
                const digits = value.replace(/\D/g, "");
                return digits.length >= 7 && digits.length <= 15;
            }, "Phone number must contain between 7 and 15 digits"),
        firstName: z
            .string()
            .min(2, "First name must contain at least 2 characters"),
        lastName: z
            .string()
            .min(2, "Last name must contain at least 2 characters"),
        address: z.string().min(5, "Address must contain at least 5 characters"),
        city: z.string().min(2, "City must contain at least 2 characters"),
        apartment: z.string().optional(),
        state: z.string().min(2, "State must contain at least 2 characters"),
        postalCode: z
            .string()
            .trim()
            .min(1, "Postal code is required")
            .max(12, "Postal code must contain no more than 12 characters"),
        country: z.string().min(1, "Country is required"),
        deliveryMethod: z.enum(["standard", "express"]),
        paymentMethod: z.enum(["card", "cash"]),
    })
    .superRefine(({ country, postalCode }, ctx) => {
        const postalCodePatterns: Record<string, RegExp> = {
            France: /^\d{5}$/,
            Germany: /^\d{5}$/,
            "United Kingdom": /^[A-Z]{1,2}\d[A-Z\d]?\s?\d[A-Z]{2}$/i,
            "United States": /^\d{5}(-\d{4})?$/,
            Poland: /^\d{2}-\d{3}$/,
            Belarus: /^\d{6}$/,
        };

        const pattern = postalCodePatterns[country];

        if (pattern && !pattern.test(postalCode)) {
            ctx.addIssue({
                code: "custom",
                path: ["postalCode"],
                message: `Invalid postal code format for ${country}`,
            });
        }
    });

export type CheckoutFormData = z.infer<typeof checkoutSchema>;

export default checkoutSchema;
