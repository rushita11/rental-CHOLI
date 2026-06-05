import { CustomerDetail, CustomersTable } from '@/component';
import { CustomerForm } from '@/component/rental';
import { useCustomerHook, useTableControls } from '@/hook';
import { getRental } from '@/services';
import React, { useEffect, useState } from 'react'

export const Customers = () => {
    const [customer, setCustomer] = useState({});
    const [rentalsData, setRentalsData] = useState([]);
    const [open, setOpen] = useState(false);
    const limit = 3
    const handleCustomerDetail = (item) => {
        setCustomer(item)
        setOpen(true)
    }

    const getCustomerStatus = (customer) => {
        const customerRental = rentalsData.filter((item) => item?.customerDocId === customer?.id);
        const hasActiveRental = customerRental.some((item) => item.rentalStatus !== "completed");
        const hasPendingPayment = customerRental.some((item) => item.paymentStatus !== "paid");
        if (hasActiveRental) {
            return "Active";
        }
        if (hasPendingPayment) {
            return "Pending-payment"
        }
        return "InActive";
    }


    const getCustomerSummary = (customer) => {
        const customerRentals = rentalsData.filter((item) => item?.customerDocId === customer?.id);
        const totalRentals = customerRentals.length;

        const activeRentals = customerRentals.filter((item) => item.returnStatus !== "returned");

        const completedRental = customerRentals.filter((item) => item.returnStatus === "returned");
        const totalPending = customerRentals.reduce((total, rental) => {
            const payableRent =
                Number(rental.rentPrice || 0) - Number(rental.discountValue || 0);
            const totalAmount = payableRent + Number(rental.deposit || 0);
            const pending = totalAmount - Number(rental.paidAmount || 0);
            return total + pending;
        }, 0);

        return {
            totalRentals,
            totalPending,
            activeRentals: activeRentals.length,
            completedRentals: completedRental.length
        }
    }

    const fetchRentals = async () => {
        const data = await getRental();
        setRentalsData(data || [])
    }
    useEffect(() => {
        fetchRentals();
    }, []);



    const { customerFormik, customerPopup, customers, setCustomerPopup, handleCustomerEdit, handleCustomerDelete, editId } = useCustomerHook();
    const {
        values: customerValues,
        handleSubmit: customerHandleSubmit,
        handleChange: customerHandleChange,
        errors: customerErrors,
        touched: customerTouched,
        handleBlur: customerHandleBlur,
    } = customerFormik;


    const {
        handleSearch,
        currentPage,
        setCurrentPage,
        handleNext,
        handlePrivious,
        pages,
        paginatedData: paginatedCustomer,
        search,
        total,
        startIndex,
        lastIndex
    } = useTableControls({ data: customers, searchKey: ["outfitName", "color", "category"], limit });

    console.log(customer, "customer");

    return (
        <>
            <CustomersTable
                handleCustomerDetail={handleCustomerDetail}
                customersData={paginatedCustomer}
                getCustomerStatus={getCustomerStatus}
                handleCustomerEdit={handleCustomerEdit}
                setCustomerPopup={setCustomerPopup}
                customerPopup={customerPopup}
                handleCustomerDelete={handleCustomerDelete}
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
                // sortBy={sortBy}
            />
            <CustomerDetail
                open={open}
                customer={customer}
                setOpen={setOpen}
                getCustomerSummary={getCustomerSummary}

            />

            <CustomerForm
                open={customerPopup}
                setOpen={setCustomerPopup}
                customerValue={customerValues}
                customerSubmit={customerHandleSubmit}
                customerError={customerErrors}
                customerHandleChange={customerHandleChange}
                customerTouched={customerTouched}
                customerHandleBlur={customerHandleBlur}
                editId={editId}
            />
        </>
    )
}
