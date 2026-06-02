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
    amountToCollect
}) => {
    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogContent className="sm:max-w-2xl">

                <DialogHeader>
                    <DialogTitle className="text-xl font-bold">
                        Collect Payment & Deliver Outfit
                    </DialogTitle>

                    <DialogDescription>
                        Confirm payment before marking outfit as delivered
                    </DialogDescription>
                </DialogHeader>

                <div className="grid grid-cols-1 gap-5 md:grid-cols-2">

                    <div>
                        <label className="mb-2 block text-sm font-semibold">
                            Customer Name
                        </label>

                        <input
                            readOnly
                            value={deliveryItem?.customerName}
                            className="h-11 w-full rounded-lg border bg-slate-100 px-3"
                        />
                    </div>

                    <div>
                        <label className="mb-2 block text-sm font-semibold">
                            Outfit Name
                        </label>

                        <input
                            readOnly
                            value={deliveryItem?.outfitName}
                            className="h-11 w-full rounded-lg border bg-slate-100 px-3 capitalize-first"
                        />
                    </div>

                    <div>
                        <label className="mb-2 block text-sm font-semibold">
                            Pending Rent
                        </label>

                        <input
                            readOnly
                            value={`₹${pendingAmount(
                                deliveryItem?.paidAmount,
                                deliveryItem?.discountValue,
                                deliveryItem?.rentPrice
                            )}`}
                            className="h-11 w-full rounded-lg border bg-slate-100 px-3"
                        />
                    </div>

                    <div>
                        <label className="mb-2 block text-sm font-semibold">
                            Security Deposit
                        </label>

                        <input
                            readOnly
                            value={`₹${deliveryItem?.deposit}`}
                            className="h-11 w-full rounded-lg border bg-slate-100 px-3"
                        />
                    </div>

                    <div>
                        <label className="mb-2 block text-sm font-semibold">
                            Amount To Collect
                        </label>

                        <input
                            readOnly
                            value={`₹${amountToCollect}`}
                            className="h-11 w-full rounded-lg border border-blue-300 bg-blue-50 px-3 font-bold text-blue-700"
                        />
                    </div>

                    <div>
                        <label className="mb-2 block text-sm font-semibold">
                            Payment Mode
                        </label>

                        <select
                            value={paymentData?.paymentMode}
                            onChange={handleChange}
                            name="paymentMode"
                            className="h-11 w-full rounded-lg border px-3"
                        >
                            <option value="">Select payment mode</option>
                            {PAYMENT_MODES.map((item) => (
                                <option
                                    key={item.value}
                                    value={item.value}
                                >
                                    {item.label}
                                </option>
                            ))}

                        </select>
                        {paymentErrors.paymentMode && (
                            <p className="mt-1 text-xs text-red-500">{paymentErrors.paymentMode}</p>
                        )}
                    </div>

                    {paymentData.paymentMode !== "cash" && (
                        <FormInput
                            label="Reference No."
                            name="referenceNo"
                            value={paymentData.referenceNo}
                            onChange={handleChange}
                            placeholder="Enter transaction / cheque / bank reference no."
                        />
                    )}

                    <FormSelect
                        label="Delivered By"
                        name="deliveredby"
                        value={values.deliveredby}
                        onChange={(e) => {
                            handleChange(e)
                            if (!editId) generateOutfitCode(e.target.value)
                        }}
                        onBlur={handleBlur}
                        error={errors.deliveredby}
                        touched={touched.deliveredby}
                        options={[
                            { label: "Choli", value: "choli" },
                            { label: "Lehenga", value: "lehenga" },
                            { label: "Gown", value: "gown" },
                            { label: "Saree", value: "saree" },
                        ]}
                    />

                    {/* <div className="md:col-span-2">
                        <label className="mb-2 block text-sm font-semibold">
                           Delivered By
                        </label>

                        <input
                            value={paymentData?.collectedAmount}
                            onChange={handleChange}
                            name="collectedAmount"
                            placeholder="Enter collected amount"
                            className="h-11 w-full rounded-lg border px-3"
                        />
                        {paymentErrors.collectedAmount && (
                            <p className="mt-1 text-xs text-red-500">{paymentErrors.collectedAmount}</p>
                        )}
                    </div> */}

                    <div className="md:col-span-2 rounded-xl border border-blue-200 bg-blue-50 p-4">
                        <div className="flex gap-2 text-sm text-blue-900">
                            <Info size={16} />
                            <p>
                                Delivery status will become delivered
                                and rental status will become active.
                            </p>
                        </div>
                    </div>
                </div>

                <div className="mt-4 flex justify-end gap-3">

                    <FormButton
                        onClick={() => setOpen(false)}
                        title="Cancel"
                        className="border border-slate-300 bg-white text-slate-700 hover:bg-slate-100"
                    />
                    <FormButton
                        onClick={handleDeliveryStatus}
                        type="submit"
                        title="Confirm Return"
                        icon={<CheckCircle size={16} />}
                        className="bg-green-600 text-white hover:bg-green-700"
                    />
                </div>
            </DialogContent>
        </Dialog>
    );
};


