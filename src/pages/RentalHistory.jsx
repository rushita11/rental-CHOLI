import { InvoicePreview, RentalDetail, RentalHistoryTable } from '@/component'
import { getRentalHistory } from '@/services'
import React, { useEffect, useState } from 'react'

export const RentalHistory = () => {
    const [open, setOpen] = useState(false);
    const [historyData, setHistoryData] = useState([]);
    const [viewItem, setViewItem] = useState({});
    const [invoiceData, setInvoiceData] = useState({});
    const fetchRentalHistory = async () => {
        try {
            const data = await getRentalHistory();
            setHistoryData(data);
        } catch (error) {
            console.log(error);
            toast.error(error.message || "Failed to history data");
        }
    }
    useEffect(() => {
        fetchRentalHistory()
    }, []);

    const handleViewDetails = (item) => {
        setViewItem(item);
        setOpen(true);
    }

    const [openInvoice, setOpenInvoice] = useState(false);
    const handlePrintInvoice = (item) => {
        console.log(item, "ttttttttttttttt");

        setOpenInvoice(true);
        setInvoiceData(item);
    }
    return (
        <>
            <RentalHistoryTable historyData={historyData} handleViewDetails={handleViewDetails} handlePrintInvoice={handlePrintInvoice} />
            <RentalDetail open={open} setOpen={setOpen} item={viewItem} />
            <InvoicePreview open={openInvoice} setOpen={setOpenInvoice} invoiceData={invoiceData} />
        </>
    )
}
