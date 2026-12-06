import { Suspense } from "react";

type PageProps = {
    params: Promise<{
        orderId: string;
    }>;
};

const ConfirmationContent = async ({ params }: PageProps) => {
    const { orderId } = await params;
    return (
        <div>
            <h1>Order Confirmed</h1>
            <p>{orderId}</p>
        </div>
    );
};

const ConfirmationPage = ({ params }: PageProps) => {
    return (
        <Suspense fallback={<div>Loading order...</div>}>
            <ConfirmationContent params={params} />
        </Suspense>
    );
};

export default ConfirmationPage;
