import React from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { CheckCircle, Info } from "lucide-react";
import { PAYMENT_MODES } from "@/component/constant";
import { FormButton, FormInput, FormSelect } from "@/component/common";

export const ReturnConfirmModal = ({
  open,
  setOpen,
  values,
  errors,
  handleSubmit,
  handleChange,
  returnItem,
  calculateRefund,
}) => {
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="rounded-2xl border border-[#ead6cb] bg-[#fffaf7] p-0 sm:max-w-2xl">
        <div className="custom-scrollbar max-h-[90vh] overflow-y-auto px-1">
          <div className="p-5">
            <DialogHeader>
              <DialogTitle className="text-2xl font-bold text-[#97002f]">
                Return Outfit & Refund Deposit
              </DialogTitle>

              <DialogDescription className="text-slate-500">
                Check outfit condition and calculate refund amount.
              </DialogDescription>
            </DialogHeader>

            <form onSubmit={handleSubmit} className="mt-5">
              <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                <FormInput
                  label="Customer Name"
                  name="customerName"
                  value={returnItem?.customerName || ""}
                  readOnly
                />

                <FormInput
                  label="Outfit Name"
                  name="outfitName"
                  value={returnItem?.outfitName || ""}
                  readOnly
                />

                <FormInput
                  label="Security Deposit"
                  name="deposit"
                  value={`₹${returnItem?.deposit || 0}`}
                  readOnly
                />

                <FormInput
                  label="Damage Charge"
                  name="damageCharge"
                  value={values?.damageCharge}
                  onChange={handleChange}
                  placeholder="Enter damage charge"
                  error={errors.damageCharge}
                  touched={true}
                />

                <FormInput
                  label="Late Charge"
                  name="lateCharge"
                  value={values?.lateCharge}
                  onChange={handleChange}
                  placeholder="Enter late charge"
                  error={errors.lateCharge}
                  touched={true}
                />

                <FormInput
                  label="Other Charge"
                  name="otherCharge"
                  value={values?.otherCharge}
                  onChange={handleChange}
                  placeholder="Enter other charge"
                  error={errors.otherCharge}
                  touched={true}
                />

                <FormSelect
                  label="Refund Payment Mode"
                  name="paymentMode"
                  value={values?.paymentMode}
                  onChange={handleChange}
                  options={PAYMENT_MODES}
                  placeholder="Select refund mode"
                  error={errors.paymentMode}
                  touched={true}
                />

                <FormInput
                  label="Refund Amount"
                  name="refundAmount"
                  value={`₹${calculateRefund()}`}
                  readOnly
                />

                <div className="md:col-span-2">
                  <label className="mb-2 block text-sm font-semibold text-slate-800">
                    Return Notes
                  </label>

                  <textarea
                    onChange={handleChange}
                    value={values?.returnNode}
                    name="returnNode"
                    rows={3}
                    placeholder="Enter return notes"
                    className="w-full rounded-xl border border-[#ead6cb] bg-white px-4 py-3 text-sm outline-none transition focus:border-[#97002f]"
                  />

                  {errors.returnNode && (
                    <p className="mt-1 text-xs font-medium text-red-500">
                      {errors.returnNode}
                    </p>
                  )}
                </div>

                <div className="md:col-span-2 rounded-2xl border border-[#ead6cb] bg-[#fff4ec] p-4">
                  <div className="flex gap-2 text-sm font-medium text-[#97002f]">
                    <Info size={16} />
                    <p>
                      After confirmation, return status will become returned and
                      rental status will become completed.
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-5 flex justify-end gap-3 border-t border-[#ead6cb] pt-4">
                <FormButton
                  onClick={() => setOpen(false)}
                  title="Cancel"
                  className="border border-[#ead6cb] bg-white text-slate-700 hover:bg-[#fff4ec] hover:text-[#97002f]"
                />

                <FormButton
                  type="submit"
                  title="Confirm Return"
                  icon={<CheckCircle size={16} />}
                  className="bg-[#97002f] text-white hover:bg-[#7a0026]"
                />
              </div>
            </form>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};