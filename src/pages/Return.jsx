import React, { useEffect, useState } from 'react'
import { useFormik } from 'formik';

import { ReturnConfirmModal, ReturnTable } from '@/component'
import { getReturnedOutfit, updateReturn } from '@/services';
import { returnSchema } from '@/validations';
import { toast } from 'sonner';

export const Return = () => {
    const [open, setOpen] = useState(false);
    const [returnData, setReturnData] = useState([]);
    const [returnItem, setReturnItem] = useState(null);
    const [refundAmount, setRefundAmount] = useState(null);
    const formik = useFormik({
        initialValues: {
            paymentMode: "",
            damageCharge: "",
            lateCharge: "",
            otherCharge: "",
            returnNode: ""
        },
        validationSchema: returnSchema,
        onSubmit: async (values, { resetForm }) => {
            const payload = {
                ...returnItem,
                returnStatus: "returned",
                rentalStatus: "completed",
                returnedAt: new Date().toISOString(),
                refundAmount: Number(refundAmount),
                damageCharge: values.damageCharge || 0,
                lateCharge: values.lateCharge || 0,
                otherCharge: values.otherCharge || 0,
                refundHistory: [
                    {
                        amount: refundAmount,
                        paymentMode: values.paymentMode,
                        type: "deposit-refund",
                        createdAt: new Date().toISOString()
                    }
                ]
            }
            try {
                await updateReturn(returnItem?.id, payload);
                toast.success("Outfit returned successfully");
                setOpen(false);
                resetForm()
                fetchReturnOutfit();
            } catch (error) {
                console.error("Return Outfit Error:", error);
                toast.error(
                    error?.message || "Failed to return outfit"
                );
            }
        }
    });

    const { handleChange, handleSubmit, errors, values } = formik
    const handleReturnModal = (item) => {
        setOpen(true);
        setReturnItem(item);
    }

    const fetchReturnOutfit = async () => {
        try {
            const data = await getReturnedOutfit();
            setReturnData(data || [])
        } catch (error) {
            console.error("Fetch Return Outfit Error:", error);

            toast.error(
                error?.message || "Failed to fetch return outfits"
            );
        }
    }

    useEffect(() => {
        fetchReturnOutfit()
    }, []);


    const calculateRefund = () => {
        const refund = Number(returnItem?.deposit || 0) - (Number(values.lateCharge || 0) + Number(values.damageCharge || 0) + Number(values.otherCharge || 0));
        setRefundAmount(refund.toFixed(2) || 0)
        return refund.toFixed(2);
    }

    return (
        <>
            <ReturnTable
                handleReturnModal={handleReturnModal}
                returnData={returnData}
            />
            <ReturnConfirmModal
                open={open}
                setOpen={setOpen}
                values={values}
                errors={errors}
                handleChange={handleChange}
                handleSubmit={handleSubmit}
                returnItem={returnItem}
                calculateRefund={calculateRefund}
                refundAmount={refundAmount}
            />
        </>
    )
}
