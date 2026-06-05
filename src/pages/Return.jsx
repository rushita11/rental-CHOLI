import React, { useEffect, useState } from 'react'
import { useFormik } from 'formik';
import { InvoicePdf, InvoicePreview, ReturnConfirmModal, ReturnTable } from '@/component'
import { getReturnedOutfit, updateReturn } from '@/services';
import { returnSchema } from '@/validations';
import { toast } from 'sonner';
import { pdf } from '@react-pdf/renderer';
import {  useTableControls } from '@/hook';

export const Return = () => {
    const [open, setOpen] = useState(false);
    const [returnData, setReturnData] = useState([]);
    const [returnItem, setReturnItem] = useState(null);
    const [refundAmount, setRefundAmount] = useState(null);
    const [openInvoice, setOpenInvoice] = useState(false);
    const [invoiceData, setInvoiceData] = useState({});
    const limit = 3;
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
        // setRefundAmount(refund.toFixed(2) || 0)
        return refund.toFixed(2);
    }

    const handlePrintInvoice = (item) => {
        setOpenInvoice(true)
        setInvoiceData(item)
    }

    const handleDownloadPDf = async () => {
        const blob = await pdf(<InvoicePdf invoiceData={invoiceData} />).toBlob();
        const url = URL.createObjectURL(blob);
        window.open(url, "_blank");
        URL.revokeObjectURL(url);
    };
    const {
        handleSearch,
        currentPage,
        setCurrentPage,
        handleNext,
        handlePrivious,
        pages,
        paginatedData: paginatedReturn,
        search,
        total,
        startIndex,
        lastIndex,
        handleSortBy,
        sortBy
    } = useTableControls({ data: returnData, searchKey: ["outfitName", "customerName", "mobile", "category"], limit });
    return (
        <>
            <ReturnTable
                handleReturnModal={handleReturnModal}
                returnData={paginatedReturn}
                handlePrintInvoice={handlePrintInvoice}
                search={search}
                handleSearch={handleSearch}
                sortBy={sortBy}
                handleSortBy={handleSortBy}
                handlePrivious={handlePrivious}
                handleNext={handleNext}
                currentPage={currentPage}
                total={total}
                pages={pages}
                setCurrentPage={setCurrentPage}
                startIndex={startIndex}
                lastIndex={lastIndex}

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
            <InvoicePreview
                open={openInvoice}
                setOpen={setOpenInvoice}
                invoiceData={invoiceData}
                handleDownloadPDf={handleDownloadPDf}
            />

        </>
    )
}
