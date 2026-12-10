"use client";

import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import checkoutSchema, {
    type CheckoutFormData,
} from "../schemas/checkoutSchema";
import { useEffect } from "react";
import { useCartStore } from "@/features/cart/store/cartStore";
import { useOrderStore } from "@/features/orders/store/orderStore";
import { useRouter } from "next/navigation";

type CheckoutFormProps = {
    onDeliveryMethodChange: (value: "standard" | "express") => void;
};

const CheckoutForm = ({
    onDeliveryMethodChange,
}: CheckoutFormProps) => {
    const {
        register,
        handleSubmit,
        control,
        setValue,
        formState: { errors, isSubmitting },
    } = useForm<CheckoutFormData>({
        resolver: zodResolver(checkoutSchema),
        defaultValues: {
            email: "",
            phone: "",
            firstName: "",
            lastName: "",
            address: "",
            city: "",
            apartment: "",
            state: "",
            postalCode: "",
            country: "",
            deliveryMethod: "standard",
            paymentMethod: "card",
        },
    });

    const items = useCartStore((state) => state.items);
    const addOrder = useOrderStore((state) => state.addOrder);
    const orders = useOrderStore((state) => state.orders);
    const clearCart = useCartStore((state) => state.clearCart);

    const selectedDeliveryMethod = useWatch({
        control,
        name: "deliveryMethod",
    });

    const router = useRouter();

    useEffect(() => {
        onDeliveryMethodChange(selectedDeliveryMethod);
    }, [selectedDeliveryMethod, onDeliveryMethodChange]);

    return (
        <form
            noValidate
            className="space-y-6"
            onSubmit={handleSubmit((data) => {
                if (items.length === 0) return;

                const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
                let orderId = "";

                do {
                    const randomValues = crypto.getRandomValues(
                        new Uint8Array(7),
                    );
                    orderId = Array.from(
                        randomValues,
                        (value) => alphabet[value % alphabet.length],
                    ).join("");
                } while (orders.some((order) => order.id === orderId));

                const createdAt = new Date().toISOString();

                const customer = {
                    email: data.email,
                    phone: data.phone,
                    firstName: data.firstName,
                    lastName: data.lastName,
                };

                const shippingAddress = {
                    address: data.address,
                    city: data.city,
                    apartment: data.apartment,
                    state: data.state,
                    postalCode: data.postalCode,
                    country: data.country,
                };

                const orderItems = items.map((item) => ({
                    productId: item.product.id,
                    quantity: item.quantity,
                }));

                const subtotal = items.reduce(
                    (total, item) => total + item.product.price * item.quantity,
                    0,
                );

                const shipping = data.deliveryMethod === "express" ? 19.99 : 0;

                const totalPrice = subtotal + shipping;

                const order = {
                    id: orderId,
                    createdAt,
                    customer,
                    shippingAddress,
                    deliveryMethod: data.deliveryMethod,
                    paymentMethod: data.paymentMethod,
                    items: orderItems,
                    totalPrice,
                };

                addOrder(order);
                clearCart();

                router.push(`/order-confirmation/${orderId}`);
            })}
        >
            <section className="rounded-lg border border-[#e6e6e8] bg-white p-5 md:p-7">
                <h2 className="mb-6 text-lg font-semibold text-[#080808]">
                    Contact Information
                </h2>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div className="sm:col-span-2">
                        <label
                            htmlFor="email"
                            className="mb-2 block text-sm font-medium text-[#080808]"
                        >
                            Email Address
                        </label>
                        <input
                            id="email"
                            type="email"
                            {...register("email")}
                            placeholder="example@email.com"
                            className="w-full rounded-md border border-[#e6e6e8] bg-white px-4 py-3 text-sm text-[#080808] outline-none transition placeholder:text-[#999] focus:border-[#2860FF]"
                        />
                        {errors.email && (
                            <p className="mt-1 text-sm text-red-500">
                                {errors.email.message}
                            </p>
                        )}
                    </div>

                    <div>
                        <label
                            htmlFor="firstName"
                            className="mb-2 block text-sm font-medium text-[#080808]"
                        >
                            First Name
                        </label>
                        <input
                            id="firstName"
                            type="text"
                            {...register("firstName")}
                            placeholder="First name"
                            className="w-full rounded-md border border-[#e6e6e8] bg-white px-4 py-3 text-sm text-[#080808] outline-none transition placeholder:text-[#999] focus:border-[#2860FF]"
                        />
                        {errors.firstName && (
                            <p className="mt-1 text-sm text-red-500">
                                {errors.firstName.message}
                            </p>
                        )}
                    </div>

                    <div>
                        <label
                            htmlFor="lastName"
                            className="mb-2 block text-sm font-medium text-[#080808]"
                        >
                            Last Name
                        </label>
                        <input
                            id="lastName"
                            type="text"
                            {...register("lastName")}
                            placeholder="Last name"
                            className="w-full rounded-md border border-[#e6e6e8] bg-white px-4 py-3 text-sm text-[#080808] outline-none transition placeholder:text-[#999] focus:border-[#2860FF]"
                        />
                        {errors.lastName && (
                            <p className="mt-1 text-sm text-red-500">
                                {errors.lastName.message}
                            </p>
                        )}
                    </div>
                </div>
            </section>

            <section className="rounded-lg border border-[#e6e6e8] bg-white p-5 md:p-7">
                <h2 className="mb-6 text-lg font-semibold text-[#080808]">
                    Shipping Address
                </h2>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div className="sm:col-span-2">
                        <label
                            htmlFor="country"
                            className="mb-2 block text-sm font-medium text-[#080808]"
                        >
                            Country / Region
                        </label>
                        <select
                            id="country"
                            {...register("country")}
                            defaultValue=""
                            className="w-full rounded-md border border-[#e6e6e8] bg-white px-4 py-3 text-sm text-[#080808] outline-none transition focus:border-[#2860FF]"
                        >
                            <option value="" disabled>
                                Select country
                            </option>
                            <option value="France">France</option>
                            <option value="Germany">Germany</option>
                            <option value="United Kingdom">
                                United Kingdom
                            </option>
                            <option value="United States">United States</option>
                            <option value="Poland">Poland</option>
                            <option value="Belarus">Belarus</option>
                        </select>
                        {errors.country && (
                            <p className="mt-1 text-sm text-red-500">
                                {errors.country.message}
                            </p>
                        )}
                    </div>

                    <div className="sm:col-span-2">
                        <label
                            htmlFor="streetAddress"
                            className="mb-2 block text-sm font-medium text-[#080808]"
                        >
                            Street Address
                        </label>
                        <input
                            id="streetAddress"
                            {...register("address")}
                            type="text"
                            placeholder="Street address"
                            className="w-full rounded-md border border-[#e6e6e8] bg-white px-4 py-3 text-sm text-[#080808] outline-none transition placeholder:text-[#999] focus:border-[#2860FF]"
                        />
                        {errors.address && (
                            <p className="mt-1 text-sm text-red-500">
                                {errors.address.message}
                            </p>
                        )}
                    </div>

                    <div className="sm:col-span-2">
                        <label
                            htmlFor="apartment"
                            className="mb-2 block text-sm font-medium text-[#080808]"
                        >
                            Apartment, Suite, etc. (optional)
                        </label>
                        <input
                            id="apartment"
                            {...register("apartment")}
                            type="text"
                            placeholder="Apartment, suite, unit, etc."
                            className="w-full rounded-md border border-[#e6e6e8] bg-white px-4 py-3 text-sm text-[#080808] outline-none transition placeholder:text-[#999] focus:border-[#2860FF]"
                        />
                    </div>

                    <div>
                        <label
                            htmlFor="city"
                            className="mb-2 block text-sm font-medium text-[#080808]"
                        >
                            City
                        </label>
                        <input
                            id="city"
                            {...register("city")}
                            type="text"
                            placeholder="City"
                            className="w-full rounded-md border border-[#e6e6e8] bg-white px-4 py-3 text-sm text-[#080808] outline-none transition placeholder:text-[#999] focus:border-[#2860FF]"
                        />
                        {errors.city && (
                            <p className="mt-1 text-sm text-red-500">
                                {errors.city.message}
                            </p>
                        )}
                    </div>

                    <div>
                        <label
                            htmlFor="state"
                            className="mb-2 block text-sm font-medium text-[#080808]"
                        >
                            State / Province
                        </label>
                        <input
                            id="state"
                            {...register("state")}
                            type="text"
                            placeholder="State / Province"
                            className="w-full rounded-md border border-[#e6e6e8] bg-white px-4 py-3 text-sm text-[#080808] outline-none transition placeholder:text-[#999] focus:border-[#2860FF]"
                        />
                        {errors.state && (
                            <p className="mt-1 text-sm text-red-500">
                                {errors.state.message}
                            </p>
                        )}
                    </div>

                    <div>
                        <label
                            htmlFor="postalCode"
                            className="mb-2 block text-sm font-medium text-[#080808]"
                        >
                            ZIP / Postal Code
                        </label>
                        <input
                            id="postalCode"
                            {...register("postalCode")}
                            type="text"
                            autoComplete="postal-code"
                            maxLength={12}
                            placeholder="Postal code"
                            className="w-full rounded-md border border-[#e6e6e8] bg-white px-4 py-3 text-sm text-[#080808] outline-none transition placeholder:text-[#999] focus:border-[#2860FF]"
                        />
                        {errors.postalCode && (
                            <p className="mt-1 text-sm text-red-500">
                                {errors.postalCode.message}
                            </p>
                        )}
                    </div>

                    <div>
                        <label
                            htmlFor="phone"
                            className="mb-2 block text-sm font-medium text-[#080808]"
                        >
                            Phone Number
                        </label>
                        <input
                            id="phone"
                            {...register("phone")}
                            onChange={(event) => {
                                const sanitizedValue = event.target.value
                                    .replace(/[^0-9+()\s-]/g, "")
                                    .replace(/(?!^)\+/g, "");
                                setValue("phone", sanitizedValue, {
                                    shouldValidate: true,
                                });
                            }}
                            type="tel"
                            inputMode="tel"
                            autoComplete="tel"
                            placeholder="+33 6 00 00 00 00"
                            className="w-full rounded-md border border-[#e6e6e8] bg-white px-4 py-3 text-sm text-[#080808] outline-none transition placeholder:text-[#999] focus:border-[#2860FF]"
                        />
                        {errors.phone && (
                            <p className="mt-1 text-sm text-red-500">
                                {errors.phone.message}
                            </p>
                        )}
                    </div>
                </div>
            </section>

            <section className="rounded-lg border border-[#e6e6e8] bg-white p-5 md:p-7">
                <h2 className="mb-6 text-lg font-semibold text-[#080808]">
                    Delivery Method
                </h2>

                <div className="space-y-4">
                    <label className="flex cursor-pointer items-center justify-between gap-4 rounded-md border border-[#e6e6e8] p-4 transition hover:border-[#2860FF]">
                        <div className="flex items-center gap-3">
                            <input
                                type="radio"
                                {...register("deliveryMethod")}
                                value="standard"
                                className="h-4 w-4 accent-[#2860FF]"
                            />
                            <div>
                                <p className="text-sm font-medium text-[#080808]">
                                    Standard Delivery
                                </p>
                                <p className="mt-1 text-xs text-[#777]">
                                    3–5 business days
                                </p>
                            </div>
                        </div>
                        <span
                            className={`text-sm font-semibold ${selectedDeliveryMethod === "standard" ? "text-green-600" : "text-[#080808]"}`}
                        >
                            Free
                        </span>
                    </label>

                    <label className="flex cursor-pointer items-center justify-between gap-4 rounded-md border border-[#e6e6e8] p-4 transition hover:border-[#2860FF]">
                        <div className="flex items-center gap-3">
                            <input
                                type="radio"
                                {...register("deliveryMethod")}
                                value="express"
                                className="h-4 w-4 accent-[#2860FF]"
                            />
                            <div>
                                <p className="text-sm font-medium text-[#080808]">
                                    Express Delivery
                                </p>
                                <p className="mt-1 text-xs text-[#777]">
                                    1–2 business days
                                </p>
                            </div>
                        </div>
                        <span className="text-sm font-semibold text-[#080808]">
                            $19.99
                        </span>
                    </label>
                </div>
                {errors.deliveryMethod && (
                    <p className="mt-1 text-sm text-red-500">
                        {errors.deliveryMethod.message}
                    </p>
                )}
            </section>

            <section className="rounded-lg border border-[#e6e6e8] bg-white p-5 md:p-7">
                <h2 className="mb-6 text-lg font-semibold text-[#080808]">
                    Payment Method
                </h2>

                <div className="space-y-4">
                    <label className="flex cursor-pointer items-center gap-3 rounded-md border border-[#e6e6e8] p-4 transition hover:border-[#2860FF]">
                        <input
                            type="radio"
                            {...register("paymentMethod")}
                            value="card"
                            className="h-4 w-4 accent-[#2860FF]"
                        />
                        <div>
                            <p className="text-sm font-medium text-[#080808]">
                                Credit / Debit Card
                            </p>
                            <p className="mt-1 text-xs text-[#777]">
                                Pay securely with your card
                            </p>
                        </div>
                    </label>

                    <label className="flex cursor-pointer items-center gap-3 rounded-md border border-[#e6e6e8] p-4 transition hover:border-[#2860FF]">
                        <input
                            type="radio"
                            {...register("paymentMethod")}
                            value="cash"
                            className="h-4 w-4 accent-[#2860FF]"
                        />
                        <div>
                            <p className="text-sm font-medium text-[#080808]">
                                Cash on Delivery
                            </p>
                            <p className="mt-1 text-xs text-[#777]">
                                Pay when your order arrives
                            </p>
                        </div>
                    </label>
                </div>
            </section>
            <div className="pt-2">
                <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full rounded-md bg-[#2860FF] px-6 py-4 text-sm font-semibold text-white transition hover:bg-[#1e4ed8] sm:w-auto"
                >
                    {isSubmitting ? "Processing..." : "Place Order"}
                </button>

                <p className="mt-3 text-xs leading-relaxed text-[#777]">
                    By placing your order, you agree to our Terms & Conditions
                    and Privacy Policy.
                </p>
            </div>
        </form>
    );
};

export default CheckoutForm;
