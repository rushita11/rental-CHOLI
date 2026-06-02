import { FormInput, FormSelect } from "@/component/common";
import { FormButton } from "@/component/common/FormButton";
import { PAYMENT_MODES } from "@/component/constant";
import { BillingSummary } from "@/component/rental";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Plus } from "lucide-react";
import React from "react";

export const RentalForm = ({
  open,
  setOpen,
  handleSubmit,
  handleChange,
  values,
  errors,
  handleOutfitChange,
  outfits,
  handleDiscountPercentage,
  handleDiscountValue,
  rentPrice,
  discountAmount,
  durationDays,
  paidAmount,
  payableRent,
  pendingRent,
  totalAmountToCollect,
  securityDeposit,
  setCustomerPopup,
  customers,
  handleCustomerChange,
  touched,
  handleBlur,
  handlePaidAmount,
  mode,
  editItem,
  editId,
}) => {
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <div className="flex justify-end py-3">
        <DialogTrigger asChild>
          <button className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[#97002f] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#7a0026]">
            <Plus size={18} />
            Add Rental
          </button>
        </DialogTrigger>
      </div>

      <DialogContent className="max-h-[90vh] overflow-y-auto rounded-2xl border border-[#ead6cb] bg-[#fffaf7] sm:max-w-7xl">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold text-[#97002f]">
            {editId ? "Update Rental" : "Create Rental"}
          </DialogTitle>
          <DialogDescription className="text-slate-500">
            Add new outfit rental details
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_380px]">
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-800">
                  Select Customer
                </label>

                <div className="flex gap-2">
                  <select
                    name="customerId"
                    value={values.customerId}
                    onBlur={handleBlur}
                    onChange={handleCustomerChange}
                    className="h-11 w-full rounded-xl border border-[#ead6cb] bg-white px-4 text-sm outline-none transition focus:border-[#97002f]"
                  >
                    <option value="">Select customer</option>

                    {customers.map((item) => (
                      <option key={item.customerId} value={item.customerId}>
                        {item.customerName}
                      </option>
                    ))}
                  </select>

                  <button
                    type="button"
                    onClick={() => setCustomerPopup(true)}
                    className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-xl bg-[#97002f] text-xl font-semibold text-white transition hover:bg-[#7a0026]"
                  >
                    +
                  </button>
                </div>

                {errors.customerId && touched?.customerId && (
                  <p className="mt-1 text-xs text-red-500">
                    {errors.customerId}
                  </p>
                )}
              </div>

              <FormInput
                label="Mobile Number"
                name="mobile"
                value={values.mobile}
                onChange={handleChange}
                onBlur={handleBlur}
                placeholder="Enter mobile number"
                error={errors.mobile}
                touched={touched.mobile}
              />

              <FormInput
                label="Address"
                name="address"
                value={values.address}
                onChange={handleChange}
                onBlur={handleBlur}
                placeholder="Enter address"
                error={errors.address}
                touched={touched.address}
              />

              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-800">
                  Given Date & Time
                </label>

                <div className="grid grid-cols-[1fr_130px] gap-2">
                  <input
                    name="givenDate"
                    value={values.givenDate}
                    onChange={handleChange}
                    type="date"
                    className="h-11 w-full rounded-xl border border-[#ead6cb] bg-white px-4 text-sm outline-none transition focus:border-[#97002f]"
                  />

                  <input
                    name="givenTime"
                    value={values.givenTime}
                    onChange={handleChange}
                    type="time"
                    className="h-11 w-full rounded-xl border border-[#ead6cb] bg-white px-4 text-sm outline-none transition focus:border-[#97002f]"
                  />
                </div>

                {(errors.givenDate || errors.givenTime) &&
                  (touched.givenDate || touched.givenTime) && (
                    <p className="mt-1 text-xs text-red-500">
                      {errors.givenDate || errors.givenTime}
                    </p>
                  )}
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-800">
                  Return Date & Time
                </label>

                <div className="grid grid-cols-[1fr_130px] gap-2">
                  <input
                    name="returnDate"
                    value={values.returnDate}
                    onChange={handleChange}
                    type="date"
                    className="h-11 w-full rounded-xl border border-[#ead6cb] bg-white px-4 text-sm outline-none transition focus:border-[#97002f]"
                  />

                  <input
                    name="returnTime"
                    value={values.returnTime}
                    onChange={handleChange}
                    type="time"
                    className="h-11 w-full rounded-xl border border-[#ead6cb] bg-white px-4 text-sm outline-none transition focus:border-[#97002f]"
                  />
                </div>

                {(errors.returnDate || errors.returnTime) &&
                  (touched.returnDate || touched.returnTime) && (
                    <p className="mt-1 text-xs text-red-500">
                      {errors.returnDate || errors.returnTime}
                    </p>
                  )}
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-800">
                  Select Outfit
                </label>

                <select
                  disabled={!values.givenDate || !values.returnDate}
                  name="outfitDocId"
                  value={values.outfitDocId}
                  onChange={handleOutfitChange}
                  className="h-11 w-full rounded-xl border border-[#ead6cb] bg-white px-4 text-sm text-slate-600 outline-none transition focus:border-[#97002f] disabled:cursor-not-allowed disabled:bg-[#fff4ec]"
                >
                  <option value="">Select outfit</option>

                  {outfits.map((item) => (
                    <option key={item?.id} value={item?.id}>
                      {item?.outfitName}
                    </option>
                  ))}
                </select>

                {errors.outfitCode && touched?.outfitCode && (
                  <p className="mt-1 text-xs text-red-500">
                    {errors.outfitCode}
                  </p>
                )}
              </div>

              <div className="grid grid-cols-1 gap-3 lg:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm font-semibold text-slate-800">
                    Rent Price
                  </label>

                  <div className="flex overflow-hidden rounded-xl border border-[#ead6cb] bg-[#fff4ec]">
                    <span className="flex h-11 items-center bg-[#f7e3da] px-4 text-sm font-semibold text-[#97002f]">
                      ₹
                    </span>

                    <input
                      readOnly
                      name="rentPrice"
                      value={values.rentPrice}
                      onChange={handleChange}
                      type="text"
                      placeholder="Auto filled rent price"
                      className="h-11 w-full bg-[#fff4ec] px-3 text-sm font-semibold text-slate-700 outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-slate-800">
                    Security Deposit
                  </label>

                  <div className="flex overflow-hidden rounded-xl border border-[#ead6cb] bg-[#fff4ec]">
                    <span className="flex h-11 items-center bg-[#f7e3da] px-4 text-sm font-semibold text-[#97002f]">
                      ₹
                    </span>

                    <input
                      readOnly
                      name="deposit"
                      value={values.deposit}
                      onChange={handleChange}
                      type="text"
                      placeholder="Auto filled deposit amount"
                      className="h-11 w-full bg-[#fff4ec] px-3 text-sm font-semibold text-slate-700 outline-none"
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3 lg:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm font-semibold text-slate-800">
                    Discount (%)
                  </label>

                  <div className="flex overflow-hidden rounded-xl border border-[#ead6cb] bg-white focus-within:border-[#97002f]">
                    <input
                      disabled={!values.rentPrice}
                      type="text"
                      name="discountPercentage"
                      value={values.discountPercentage}
                      onChange={handleDiscountPercentage}
                      placeholder="Enter discount %"
                      className="h-11 w-full px-4 text-sm outline-none disabled:cursor-not-allowed disabled:bg-[#fff4ec]"
                    />

                    <span className="flex h-11 items-center bg-[#fff4ec] px-4 text-sm font-semibold text-[#97002f]">
                      %
                    </span>
                  </div>

                  {errors.discountPercentage && touched?.rentPrice && (
                    <p className="mt-1 text-xs text-red-500">
                      {errors.discountPercentage}
                    </p>
                  )}
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-slate-800">
                    Discount Value
                  </label>

                  <div className="flex overflow-hidden rounded-xl border border-[#ead6cb] bg-white focus-within:border-[#97002f]">
                    <input
                      disabled={!values.rentPrice}
                      type="text"
                      name="discountValue"
                      onBlur={handleBlur}
                      value={values.discountValue}
                      onChange={handleDiscountValue}
                      placeholder="Auto calculated"
                      className="h-11 w-full px-4 text-sm outline-none disabled:cursor-not-allowed disabled:bg-[#fff4ec]"
                    />

                    <span className="flex h-11 items-center bg-[#fff4ec] px-4 text-sm font-semibold text-[#97002f]">
                      ₹
                    </span>
                  </div>

                  {errors.discountValue && touched?.discountValue && (
                    <p className="mt-1 text-xs text-red-500">
                      {errors.discountValue}
                    </p>
                  )}
                </div>

                <div className="-mt-2 md:col-span-2">
                  <p className="text-xs text-slate-500">
                    Enter either Discount % or Discount Value. The other one
                    will be auto calculated.
                  </p>
                </div>
              </div>

              <div className="flex w-full gap-3">
                <FormInput
                  label="Paid / Advance Amount"
                  name="paidAmount"
                  value={values.paidAmount}
                  onChange={handlePaidAmount}
                  onBlur={handleBlur}
                  placeholder="Enter paid amount"
                  error={errors.paidAmount}
                  touched={touched.paidAmount}
                />

                {mode === "active" && (
                  <FormInput
                    label="Delivery Amount"
                    name="deliveryAmount"
                    value={values.deliveryAmount}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    placeholder="Enter paid amount"
                    error={errors.deliveryAmount}
                    touched={touched.deliveryAmount}
                  />
                )}
              </div>

              <div className="flex w-full gap-3">
                <FormSelect
                  label="Advance Payment Mode"
                  name="advancePaymentMode"
                  value={values.advancePaymentMode}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  options={PAYMENT_MODES}
                  error={errors.advancePaymentMode}
                  touched={touched.advancePaymentMode}
                  placeholder="Select payment mode"
                />

                {mode === "active" && (
                  <FormSelect
                    label="Delivery Payment Mode"
                    name="deliveryPaymentMode"
                    value={values.deliveryPaymentMode}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    options={PAYMENT_MODES}
                    error={errors.deliveryPaymentMode}
                    touched={touched.deliveryPaymentMode}
                    placeholder="Select payment mode"
                  />
                )}
              </div>

              <div className="md:col-span-2">
                <label className="mb-2 block text-sm font-semibold text-slate-800">
                  Notes
                </label>

                <textarea
                  name="notes"
                  value={values.notes}
                  onChange={handleChange}
                  rows={4}
                  placeholder="Enter additional notes"
                  className="w-full rounded-xl border border-[#ead6cb] bg-white px-4 py-3 text-sm outline-none transition focus:border-[#97002f]"
                />

                {errors.notes && touched?.notes && (
                  <p className="mt-1 text-xs text-red-500">
                    {errors.notes}
                  </p>
                )}
              </div>
            </div>

            <BillingSummary
              rentPrice={rentPrice}
              discountAmount={discountAmount}
              durationDays={durationDays}
              paidAmount={paidAmount}
              payableRent={payableRent}
              pendingRent={pendingRent}
              totalAmountToCollect={totalAmountToCollect}
              securityDeposit={securityDeposit}
            />
          </div>

          <div className="flex items-center gap-3">
            <FormButton
              type="submit"
              title={editId ? "Update" : "Create"}
              className="mt-6 h-11 w-32 rounded-xl bg-[#97002f] text-white hover:bg-[#7a0026]"
            />
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};