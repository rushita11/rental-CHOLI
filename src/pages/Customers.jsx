import { CustomerDetail, CustomersTable } from '@/component';
import { CustomerForm } from '@/component/rental';
import { useCustomerHook } from '@/hook';
import { getRental } from '@/services';
import React, { useEffect, useState } from 'react'

export const Customers = () => {
    const [customer, setCustomer] = useState({});
    const [rentalsData, setRentalsData] = useState([]);
    const [open, setOpen] = useState(false);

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

    
    
    const { customerFormik, customerPopup, customers, setCustomerPopup, handleCustomerEdit, handleCustomerDelete, editId} = useCustomerHook();
    const {
        values: customerValues,
        handleSubmit: customerHandleSubmit,
        handleChange: customerHandleChange,
        errors: customerErrors,
        touched: customerTouched,
        handleBlur: customerHandleBlur,
    } = customerFormik;

    
    return (
        <>
            <CustomersTable
                handleCustomerDetail={handleCustomerDetail}
                customersData={customers}
                getCustomerStatus={getCustomerStatus}
                handleCustomerEdit={handleCustomerEdit}
                setCustomerPopup={setCustomerPopup}
                customerPopup={customerPopup}
                handleCustomerDelete={handleCustomerDelete}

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
