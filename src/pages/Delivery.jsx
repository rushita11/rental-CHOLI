import { DeliveryPaymentModal, DeliveryTable } from '@/component'
import { useTableControls } from '@/hook';
import { getDeliveryRental, updateDelivery } from '@/services';
import React, { useEffect, useState } from 'react'
import { toast } from 'sonner';

export const Delivery = () => {
    const users = JSON.parse(localStorage.getItem("_users")) || {};
    const [openPaymentModal, setOpenPaymentModal] = useState(false);
    const [deliveryData, setDeliveryData] = useState([]);
    const [deliveryItem, setDeliveryItem] = useState(null);
    const [paymentData, setPaymentData] = useState({
        paymentMode: "",
        referenceId: "",
    });
    const [paymentErrors, setPaymentErrors] = useState({});
    const limit = 3;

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
            if (name === "paymentMode" && value !== "cash") {
                errors.referenceId = `Refrence Id is required`
                if (value === "") {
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
        console.log(paymentData, "paymentData");

        const errors = {}

        if (!paymentData?.paymentMode) {
            errors.paymentMode = "Payment mode is required";
        }
        if (paymentData.paymentMode !== "cash" && paymentData?.referenceId === "") {
            errors.referenceId = `Refrence Id is required`;
        }

        if (Object.keys(errors).length > 0) {
            setPaymentErrors(errors);
            return;
        }
        try {
            const payload = {
                ...deliveryItem,
                paidAmount: (Number(deliveryItem?.paidAmount) || 0) + (Number(amountToCollect) || 0),
                deliveryAmount: Number(amountToCollect),
                paymentStatus: "paid",
                deliveryStatus: "delivered",
                referenceId: paymentData?.referenceId,
                invoiceNo: `INV-${new Date().getFullYear() - Date.now()}`,
                rentalStatus: "active",
                deliveredAt: new Date().toISOString(),
                deliveredByName: users.name,
                paymentHistory: [...(deliveryItem?.paymentHistory || []), {
                    paymentMode: paymentData.paymentMode,
                    type: "delivery",
                    createdAt: new Date().toISOString(),
                    amount: Number(amountToCollect)
                }]
            }
            await updateDelivery(deliveryItem?.id, payload);
            toast.success("Outfit delivered successfully");
            setOpenPaymentModal(false);
            setPaymentErrors({});
            setPaymentData({
                paymentMode: "",
                referenceId: "",
            });
            fetchDeliveryData();
        } catch (error) {
            console.error("Update Delivery Error:", error);

            toast.error(
                error?.message || "Failed to update delivery status"
            );

        }
    }


    const {
        handleSearch,
        currentPage,
        setCurrentPage,
        handleNext,
        handlePrivious,
        pages,
        paginatedData: paginatedDelivery,
        search,
        total,
        startIndex,
        lastIndex,
        handleSortBy,
        sortBy
    } = useTableControls({ data: deliveryData, searchKey: ["outfitName", "customerName", "mobile", "category"], limit });

    console.log(search, "searrr");

    return (
        <>
            <DeliveryTable
                handlePaymentModal={handlePaymentModal}
                openPaymentModal={openPaymentModal}
                deliveryData={paginatedDelivery}
                deliveryItem={deliveryItem}
                pendingAmount={pendingAmount}
                handleSearch={handleSearch}
                search={search}
                handleSortBy={handleSortBy}
                sortBy={sortBy}
                handlePrivious={handlePrivious}
                handleNext={handleNext}
                currentPage={currentPage}
                total={total}
                pages={pages}
                setCurrentPage={setCurrentPage}
                startIndex={startIndex}
                lastIndex={lastIndex}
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