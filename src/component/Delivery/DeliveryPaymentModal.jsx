import React from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";

import { Info, CheckCircle } from "lucide-react";
import { PAYMENT_MODES } from "@/component/constant";
import { FormButton, FormInput, FormSelect } from "@/component/common";

export const DeliveryPaymentModal = ({
  open,
  setOpen,
  deliveryItem,
  pendingAmount,
  handleDeliveryStatus,
  paymentErrors,
  handleChange,
  paymentData,
  amountToCollect,
}) => {
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent
        className="max-h-[90vh] overflow-y-auto rounded-2xl border   sm:max-w-2xl custom-scrollbar"
      >
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold text-[#97002f]">
            Collect Payment & Deliver Outfit
          </DialogTitle>

          <DialogDescription className="text-slate-500">
            Confirm payment before marking outfit as delivered
          </DialogDescription>
        </DialogHeader>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          <FormInput
            readOnly
            label="Customer Name"
            name="customerName"
            value={deliveryItem?.customerName || ""}
          />

          <FormInput
            readOnly
            label="Outfit Name"
            name="outfitName"
            value={deliveryItem?.outfitName || ""}
          />

          <FormInput
            readOnly
            label="Pending Rent"
            name="pendingRent"
            value={`₹${pendingAmount(
              deliveryItem?.paidAmount,
              deliveryItem?.discountValue,
              deliveryItem?.rentPrice
            )}`}
          />

          <FormInput
            readOnly
            label="Security Deposit"
            name="securityDeposit"
            value={`₹${deliveryItem?.deposit || 0}`}
          />

          <FormInput
            readOnly
            label="Amount To Collect"
            name="amountToCollect"
            value={`₹${amountToCollect || 0}`}
            className="font-bold text-[#97002f]"
          />

          <FormSelect
            label="Payment Mode"
            name="paymentMode"
            value={paymentData?.paymentMode}
            onChange={handleChange}
            options={PAYMENT_MODES}
            error={paymentErrors.paymentMode}
            touched={true}
            placeholder="Select payment mode"
          />

          {paymentData.paymentMode !== "cash" && (
            <FormInput
              label="Transaction / Reference No."
              name="referenceId"
              value={paymentData.referenceId}
              onChange={handleChange}
              placeholder="Enter transaction / cheque / bank reference no."
              error={paymentErrors.referenceId}
              touched={true}
            />
          )}

          <div className="md:col-span-2 rounded-2xl border border-[#ead6cb] bg-[#fff4ec] p-4">
            <div className="flex gap-2 text-sm font-medium text-[#97002f]">
              <Info size={16} />
              <p>
                Delivery status will become delivered and rental status will
                become active.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-5 flex justify-end gap-3 border-t border-[#ead6cb] pt-4">
          <FormButton
            onClick={() => setOpen(false)}
            title="Cancel"
            className="
              border
              border-[#ead6cb]
              bg-white
              text-black
              hover:bg-[#fff4ec]
              hover:text-[#97002f]
            "
          />

          <FormButton
            onClick={handleDeliveryStatus}
            type="submit"
            title="Confirm Delivery"
            icon={<CheckCircle size={16} />}
            className="
              bg-[#97002f]
              text-white
              hover:bg-[#7a0026]
            "
          />
        </div>
      </DialogContent>
    </Dialog>
  );
};