import { RentalForm, RentalTable } from '@/component/rental'
import { CustomerForm } from '@/component/rental/CustomerForm';
import { generateCustomerId } from '@/helper/rentalHelper';
import { useCustomerHook, useTableControls } from '@/hook';
import { addRental, getOutfits, getRental, deleteRental, updateRental } from '@/services';
// import { addCustomer, getCustomers } from '@/services/customerService';
import { customerSchema, rentalSchema } from '@/validations';
import { useFormik } from 'formik'
import React, { useEffect, useState } from 'react'
import { toast } from 'sonner';

export const Rental = () => {
  const [open, setOpen] = useState(false);
  const [outfits, setOutfits] = useState([]);
  const [rentals, setRentals] = useState([]);
  const [mode, setMode] = useState("booked");
  const [editItem, setEditItem] = useState({});
  const [editId, setEditId] = useState(null);
  const [loading, setLoading] = useState(true);
  const limit = 3;
  const getPaymentStatus = (advance, delivery, deposit, rentPrice) => {
    if ((advance + delivery) === 0) {
      return "pending"
    } else if ((advance + delivery) === (deposit + rentPrice)) {
      return "paid"
    } else {
      return "partial"
    }
  }

  const handleCustomerChange = (e) => {
    const { name, value } = e.target;
    const findCustomer = customers.find((c) => c.customerId === value);
    setFieldValue("customerName", findCustomer?.customerName);
    setFieldValue('mobile', findCustomer.mobile);
    setFieldValue('customerId', value);
    setFieldValue('address', findCustomer.address);
    setFieldValue('customerDocId', findCustomer.id);
  }

  const formik = useFormik({
    initialValues: {
      customerName: "",
      mobile: "",
      outfitCode: "",
      outfitName: "",
      rentPrice: "",
      deposit: "",
      paymentStatus: "",
      givenDate: "",
      returnDate: "",
      paidAmount: "",
      givenTime: "",
      returnTime: "",
      discountPercentage: "",
      discountValue: "",
      notes: "",
      customerId: "",
      address: "",
      advancePaymentMode: "",
      deliveryPaymentMode: "",
      deliveryAmount: ""
    },
    validationSchema: rentalSchema(mode),
    onSubmit: async (values, { resetForm }) => {
      const { paymentMode, ...restValues } = values;

      try {
        if (editId) {
          // console.log(restValues, "restValues");
          // const payload = {
          //   ...editItem,
          //   ...restValues,
          //   advanceAmount: values.paidAmount
          // }

          // await updateRental(payload);
        } else {

          const payload = {
            ...restValues,
            isDeleted: false,
            advanceAmount: values.paidAmount,
            deliveryAmount: Number(values.deliveryAmount || 0),
            discountValue: Number(values.discountValue || 0),
            paymentHistory: [{
              type: "advance",
              amount: Number(values.paidAmount) || 0,
              paymentMode: values.advancePaymentMode,
              createdAt: new Date().toISOString(),
            }],
            paymentStatus: getPaymentStatus(values.deliveryAmount, values.advanceAmount, values.deposit, values.rentPrice),
            deliveryStatus: "pending",
            returnStatus: "not-returned",
            rentalStatus: "booked",
            deliveryDateTime: `${values.givenDate}T${values.givenTime}`,
            returnDateTime: `${values.returnDate}T${values.returnTime}`,
            createdAt: new Date().toISOString(),
          }
          await addRental(payload);
        }
        setEditItem({});
        setEditId(null)
        resetForm();
        setOpen(false);
        fetchOutFit();
        fetchRental();
        toast.success("Rental added Successfully!");

      } catch (error) {
        toast.error(error.message || "Failed to add Rental data");
        console.log(error);
      }
    }
  });

  const { customerFormik, customerPopup, customers, setCustomerPopup } = useCustomerHook();

  const fetchOutFit = async () => {
    try {
      const data = await getOutfits();
      setOutfits(data || []);
    } catch (error) {
      console.error("Fetch Outfit Error:", error);

      toast.error(
        error?.message || "Failed to fetch outfits"
      );
    }
  }

  const fetchRental = async () => {
    try {
      setLoading(true)
      const data = await getRental();
      setRentals(data);
    } catch (error) {
      console.error("Fetch Rental Error:", error);
      toast.error(
        error?.message || "Failed to fetch rental data"
      );
    }
    finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchOutFit();
    fetchRental();
  }, []);

  const handleDelete = async (item) => {
    try {
      await deleteRental(item);
      toast.success("Rental deleted successfully");
      await fetchRental();
    } catch (error) {
      console.error("Delete Rental Error:", error);

      toast.error(
        error?.message || "Failed to delete rental"
      );
    }
  };

  const handleEdit = (item) => {
    setOpen(true);
    setMode(item?.rentalStatus);
    setEditItem(item);
    setEditId(item?.id)
    const advancePayment = item.paymentHistory.find((item) => item.type === "advance");
    const deliveryPayment = item.paymentHistory.find((item) => item.type === "delivery");

    setValues({
      address: item?.address,
      customerId: item?.customerId,
      mobile: item?.mobile,
      givenDate: item?.givenDate,
      givenTime: item?.givenTime,
      returnDate: item?.returnDate,
      returnTime: item?.returnTime,
      outfitDocId: item?.outfitDocId,
      discountValue: item?.discountValue,
      discountPercentage: item?.discountPercentage,
      paidAmount: Number(item?.advanceAmount || 0),
      deliveryAmount: Number(item?.deliveryAmount || 0),
      notes: item?.notes,
      deposit: item?.deposit,
      rentPrice: item?.rentPrice,
      advancePaymentMode: advancePayment?.paymentMode,
      deliveryPaymentMode: deliveryPayment?.paymentMode
    })
  }

  const { handleChange, handleSubmit, errors, values, setValues, setFieldValue, handleBlur, touched, setFieldError } = formik
  const getOutfitName = (id) => {

    const outfit = outfits.find((item) => item?.id === id);

    return outfit?.outfitName
  }

  const handleOutfitChange = (e) => {
    const selectedOutfitId = e.target.value;
    const selectOutfit = outfits.find((item) => item?.id === selectedOutfitId);

    const rentPrice = Number(selectOutfit?.rentPrice) || 0;
    const deposit = Number(selectOutfit?.deposit) || 0;

    setValues({
      ...values,
      outfitDocId: selectedOutfitId,
      outfitCode: selectOutfit?.outfitCode,
      rentPrice: rentPrice,
      deposit: deposit,
      outfitName: selectOutfit?.outfitName
    })
  };


  const handleDiscountPercentage = (e) => {
    const discountPercentage = Number(e.target.value);
    if (discountPercentage > 99) {
      return
    }

    if (isNaN(discountPercentage)) {
      return
    }
    const rentPrice = Number(values.rentPrice);
    const discountAmount =
      (rentPrice * discountPercentage) / 100;
    setValues({
      ...values,
      discountPercentage,
      discountValue: discountAmount.toFixed(2),
    });
  };

  const handlePaidAmount = (e) => {
    const paidAmount = Number(e.target.value);
    const rentPrice = Number(values.rentPrice) || 0;
    const deposit = Number(values.deposit) || 0;
    const discountValue = Number(values.discountValue) || 0;

    const payableRent = rentPrice - discountValue;
    const maxAmount = payableRent + deposit;
    if (isNaN(paidAmount)) {
      return
    }
    if (paidAmount > maxAmount) {
      setFieldError(
        "paidAmount",
        "Paid amount cannot be more than payable rent + deposit"
      );
      return;
    }

    setFieldValue("paidAmount", paidAmount);
  }

  const handleDiscountValue = (e) => {
    const discountAmount = Number(e.target.value);
    const rentPrice = Number(values.rentPrice);
    if (discountAmount > rentPrice) {
      setFieldError('discountValue', "Discount value cannot be more than rent price")
      return
    }

    if (isNaN(discountAmount)) {
      return
    }
    // Calculate percentage
    const discountPercentage =
      (discountAmount / rentPrice) * 100;

    setValues({
      ...values,
      discountValue: discountAmount,
      discountPercentage: discountPercentage.toFixed(2),
    });
  };

  const calculateRentalDays = (givenDate, returnDate) => {
    if (!givenDate || !returnDate) return 0;

    const start = new Date(givenDate);
    const end = new Date(returnDate);

    const diffTime = end - start;

    if (diffTime < 0) return 0;

    return Math.max(1, Math.ceil(diffTime / (1000 * 60 * 60 * 24)));
  };

  const rentPrice = Number(values.rentPrice || 0);
  const discountAmount = Number(values.discountValue || 0);
  const paidAmount = Number(values.paidAmount || 0);
  const securityDeposit = Number(values.deposit || 0);

  const durationDays = calculateRentalDays(
    values.givenDate,
    values.returnDate
  );

  const rentTotal = rentPrice;
  const payableRent = rentTotal - discountAmount;
  const pendingRent = payableRent - paidAmount;
  const totalAmountToCollect = pendingRent + securityDeposit;

  const {
    values: customerValues,
    handleSubmit: customerHandleSubmit,
    handleChange: customerHandleChange,
    errors: customerErrors,
    touched: customerTouched,
    handleBlur: customerHandleBlur,
  } = customerFormik;


  const { handleSearch,
    currentPage,
    setCurrentPage,
    handleNext,
    handlePrivious,
    pages,
    paginatedData: paginatedRentals,
    handleCategoryFilter,
    selectedCategory,
    search,
    total,
    startIndex,
    lastIndex,
    handleSortBy,
    sortBy
  } = useTableControls({ data: rentals, searchKey: ["outfitName", "customerName", "mobile", "category"], limit });

  const handleRental = () => {
    setOpen(true)
  }

  return (
    <>
      <RentalForm
        open={open}
        setOpen={setOpen}
        handleSubmit={handleSubmit}
        handleChange={handleChange}
        errors={errors}
        values={values}
        outfits={outfits}
        handleOutfitChange={handleOutfitChange}
        handleDiscountPercentage={handleDiscountPercentage}
        handleDiscountValue={handleDiscountValue}
        rentPrice={rentPrice}
        discountAmount={discountAmount}
        paidAmount={paidAmount}
        durationDays={durationDays}
        securityDeposit={securityDeposit}
        payableRent={payableRent}
        pendingRent={pendingRent}
        totalAmountToCollect={totalAmountToCollect}
        setCustomerPopup={setCustomerPopup}
        customers={customers}
        handleCustomerChange={handleCustomerChange}
        handleBlur={handleBlur}
        touched={touched}
        handlePaidAmount={handlePaidAmount}
        mode={mode}
        editItem={editItem}
        editId={editId}

      />
      <RentalTable
        rentals={paginatedRentals}
        getOutfitName={getOutfitName}
        handleDelete={handleDelete}
        handleEdit={handleEdit}
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        handleNext={handleNext}
        handlePrivious={handlePrivious}
        pages={pages}
        handleCategoryFilter={handleCategoryFilter}
        selectedCategory={selectedCategory}
        search={search}
        total={total}
        startIndex={startIndex}
        lastIndex={lastIndex}
        handleSearch={handleSearch}
        handleSortBy={handleSortBy}
        sortBy={sortBy}
        loading={loading}
        limit={limit}
        handleRental={handleRental}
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

      />
    </>
  )
}
