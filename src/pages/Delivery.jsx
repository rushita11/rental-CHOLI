import { DeliveryPaymentModal, DeliveryTable } from '@/component'
import { getDeliveryRental, updateDelivery } from '@/services';
import React, { useEffect, useState } from 'react'
import { toast } from 'sonner';

export const Delivery = () => {
    const [openPaymentModal, setOpenPaymentModal] = useState(false);
    const [deliveryData, setDeliveryData] = useState([]);
    const [deliveryItem, setDeliveryItem] = useState(null);
    const [paymentData, setPaymentData] = useState({
        paymentMode: "",
        collectedAmount: "",
    });
    const [paymentErrors, setPaymentErrors] = useState({})

    const handlePaymentModal = (item) => {
        setOpenPaymentModal(true);
        setDeliveryItem(item)
    }

    const fetchDeliveryData = async () => {
        try {
            const data = await getDeliveryRental();
            setDeliveryData(data || []);
        } catch (error) {
            console.error("Fetch Delivery Error:", error);

            toast.error(
                error?.message || "Failed to fetch delivery data"
            );
        }
    }

    useEffect(() => {
        fetchDeliveryData()
    }, []);

    const pendingAmount = (paid, discount, rent) => {
        const pendingAmount = Number(rent) - (Number(discount) + Number(paid));
        return pendingAmount.toFixed(2);
    };

    const amountToCollect =
        Number(deliveryItem?.rentPrice || 0) -
        (Number(deliveryItem?.discountValue || 0) +
            Number(deliveryItem?.paidAmount || 0)) +
        Number(deliveryItem?.deposit || 0);


    const handleChange = (e) => {
        const { name, value } = e.target;
        setPaymentData((prev) => ({
            ...prev,
            [name]: value
        }));
        setPaymentErrors((prev) => {
            const errors = { ...prev };
            if (name === "collectedAmount") {
                if (Number(value) !== Number(amountToCollect)) {
                    errors.collectedAmount = `Collected amount must be ₹${amountToCollect}`
                } else {
                    errors[name] = ""
                }
            } else {
                errors[name] = ""
            }
            return errors
        });
    }

    const handleDeliveryStatus = async () => {
        const errors = {}

        if (!paymentData?.paymentMode) {
            errors.paymentMode = "Payment mode is required";
        }
        if (!paymentData?.collectedAmount) {
            errors.collectedAmount = "Collected amount is required";
        } else if (Number(paymentData?.collectedAmount) !== Number(amountToCollect)) {
            errors.collectedAmount = `Collected amount must be ₹${amountToCollect}`;
        }
        if (Object.keys(errors).length > 0) {
            setPaymentErrors(errors);
            return;
        }
        try {
            const payload = {
                ...deliveryItem,
                paidAmount: (Number(deliveryItem?.paidAmount) || 0) + (Number(paymentData?.collectedAmount) || 0),
                deliveryAmount: Number(paymentData?.collectedAmount),
                paymentStatus: "paid",
                deliveryStatus: "delivered",
                delivertedAt: new Date().toISOString(),
                invoiceNo: `INV-${new Date().getFullYear() - Date.now().slice(0, 4)}`,
                rentalStatus: "active",
                deliveredAt: new Date().toISOString(),
                deliveredByName: "",
                paymentHistory: [...(deliveryItem?.paymentHistory || []), {
                    paymentMode: paymentData.paymentMode,
                    type: "delivery",
                    createdAt: new Date().toISOString(),
                    amount: Number(paymentData.collectedAmount)
                }]
            }
            await updateDelivery(deliveryItem?.id, payload);
            toast.success("Outfit delivered successfully");
            setOpenPaymentModal(false);
            setPaymentErrors({});
            setPaymentData({
                paymentMode: "",
                collectedAmount: "",
            });
            fetchDeliveryData();
        } catch (error) {
            console.error("Update Delivery Error:", error);

            toast.error(
                error?.message || "Failed to update delivery status"
            );

        }
    }


    console.log(new Date().getFullYear(), "get full");

    return (
        <>
            <DeliveryTable
                handlePaymentModal={handlePaymentModal}
                openPaymentModal={openPaymentModal}
                deliveryData={deliveryData}
                deliveryItem={deliveryItem}
                pendingAmount={pendingAmount}
            />
            <DeliveryPaymentModal
                pendingAmount={pendingAmount}
                amountToCollect={amountToCollect}
                paymentData={paymentData}
                open={openPaymentModal}
                deliveryItem={deliveryItem}
                handleDeliveryStatus={handleDeliveryStatus}
                paymentErrors={paymentErrors}
                handleChange={handleChange}
                setOpen={setOpenPaymentModal}
            />
        </>
    )
}


// {
//   deliveredById: "EMP-001",
//   deliveredByName: "Rushita"
// }