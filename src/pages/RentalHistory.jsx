import { InvoicePdf, InvoicePreview, RentalDetail, RentalHistoryTable } from '@/component'
import { useTableControls } from '@/hook';
import { getRentalHistory } from '@/services'
import { pdf } from '@react-pdf/renderer';
import React, { useEffect, useState } from 'react'

export const RentalHistory = () => {
    const [open, setOpen] = useState(false);
    const [historyData, setHistoryData] = useState([]);
    const [viewItem, setViewItem] = useState({});
    const [invoiceData, setInvoiceData] = useState({});
    const [openInvoice, setOpenInvoice] = useState(false);
    const limit = 3;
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

    const handleViewInvoice = (item) => {
        setOpenInvoice(true);
        setInvoiceData(item);
    }

    const handleDownloadPDf = async (item) => {
        const blob = await pdf(<InvoicePdf invoiceData={item} />).toBlob();
        const url = URL.createObjectURL(blob);
        window.open(url, "_blank");
        const link = document.createElement('a');
        link.href = url;
        link.download = url;
        link.click();
        URL.revokeObjectURL(url);
    };
 
    const {
        handleSearch,
        currentPage,
        setCurrentPage,
        handleNext,
        handlePrivious,
        pages,
        paginatedData: paginatedHistory,
        search,
        total,
        startIndex,
        lastIndex,
        sortBy,
        handleSortBy
    } = useTableControls({ data: historyData, searchKey: ["outfitName", "category"], limit })
    return (
        <>
            <RentalHistoryTable
                historyData={paginatedHistory}
                handleViewDetails={handleViewDetails}
                handlePrivious={handlePrivious}
                handleNext={handleNext}
                currentPage={currentPage}
                total={total}
                pages={pages}
                setCurrentPage={setCurrentPage}
                startIndex={startIndex}
                lastIndex={lastIndex}
                search={search}
                handleSearch={handleSearch}
                sortBy={sortBy}
                handleSortBy={handleSortBy}
                handleDownloadPDf={handleDownloadPDf}
                handleViewInvoice={handleViewInvoice}
            />
            <RentalDetail
                open={open}
                setOpen={setOpen}
                item={viewItem} />
            <InvoicePreview
                open={openInvoice}
                setOpen={setOpenInvoice}
                invoiceData={invoiceData}
                handleDownloadPDf={handleDownloadPDf}
            />
        </>
    )
}
