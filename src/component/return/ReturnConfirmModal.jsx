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
import { FormButton, FormInput } from "@/component/common";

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
            <DialogContent className="sm:max-w-2xl">
                <DialogHeader>
                    <DialogTitle className="text-xl font-bold">
                        Return Outfit & Refund Deposit
                    </DialogTitle>
                    <DialogDescription>
                        Check outfit condition and calculate refund amount.
                    </DialogDescription>
                </DialogHeader>
                <form onSubmit={handleSubmit}>
                    <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                        <FormInput
                            label="Customer Name"
                            name="customerName"
                            value={returnItem?.customerName || ""}
                            readOnly
                        />
                        <div>
                            <label className="mb-2 block text-sm font-semibold">Outfit Name</label>
                            <input
                                readOnly
                                value={returnItem?.outfitName}
                                className="h-11 w-full rounded-lg border bg-slate-100 px-3"
                            />
                        </div>

                        <div>
                            <label className="mb-2 block text-sm font-semibold">Security Deposit</label>
                            <input
                                readOnly
                                value={returnItem?.deposit}
                                className="h-11 w-full rounded-lg border bg-slate-100 px-3"
                            />
                        </div>
                        <div>
                            <label className="mb-2 block text-sm font-semibold">Damage Charge</label>
                            <input
                                onChange={handleChange} value={values?.damageCharge} name="damageCharge"
                                type="text"
                                placeholder="Enter damage charge"
                                className="h-11 w-full rounded-lg border px-3"
                            />
                            {errors.damageCharge && (
                                <p className="mt-1 text-xs text-red-500">{errors.damageCharge}</p>
                            )}
                        </div>

                        <div>
                            <label className="mb-2 block text-sm font-semibold">Late Charge</label>
                            <input
                                onChange={handleChange} value={values?.lateCharge} name="lateCharge"
                                type="text"
                                placeholder="Enter late charge"
                                className="h-11 w-full rounded-lg border px-3"
                            />
                            {errors.lateCharge && (
                                <p className="mt-1 text-xs text-red-500">{errors.lateCharge}</p>
                            )}
                        </div>

                        <div>
                            <label className="mb-2 block text-sm font-semibold">Other Charge</label>
                            <input
                                onChange={handleChange} value={values?.otherCharge} name="otherCharge"
                                type="text"
                                placeholder="Enter other charge"
                                className="h-11 w-full rounded-lg border px-3"
                            />
                            {errors.otherCharge && (
                                <p className="mt-1 text-xs text-red-500">{errors.otherCharge}</p>
                            )}
                        </div>

                        <div>
                            <label className="mb-2 block text-sm font-semibold">Refund Payment Mode</label>
                            <select className="h-11 w-full rounded-lg border px-3" onChange={handleChange} value={values?.paymentMode} name="paymentMode">
                                <option value="">Select refund mode</option>
                                {PAYMENT_MODES.map((item) => (
                                    <option
                                        key={item.value}
                                        value={item.value}
                                    >
                                        {item.label}
                                    </option>
                                ))}

                            </select>
                            {errors.paymentMode && (
                                <p className="mt-1 text-xs text-red-500">{errors.paymentMode}</p>
                            )}
                        </div>

                        <div>
                            <label className="mb-2 block text-sm font-semibold">Refund Amount</label>
                            <input
                                readOnly
                                value={calculateRefund()}
                                className="h-11 w-full rounded-lg border border-green-300 bg-green-50 px-3 font-bold text-green-700"
                            />

                        </div>

                        <div className="md:col-span-2">
                            <label className="mb-2 block text-sm font-semibold">Return Notes</label>
                            <textarea
                                onChange={handleChange} value={values?.returnNode} name="returnNode"
                                rows={3}
                                placeholder="Enter return notes"
                                className="w-full rounded-lg border px-3 py-3 text-sm outline-none"
                            />
                            {errors.returnNode && (
                                <p className="mt-1 text-xs text-red-500">{errors.returnNode}</p>
                            )}
                        </div>

                        <div className="md:col-span-2 rounded-xl border border-blue-200 bg-blue-50 p-4">
                            <div className="flex gap-2 text-sm text-blue-900">
                                <Info size={16} />
                                <p>
                                    After confirmation, return status will become returned and rental status will become completed.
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
                            type="submit"
                            title="Confirm Return"
                            icon={<CheckCircle size={16} />}
                            className="bg-green-600 text-white hover:bg-green-700"
                        />
                    </div>
                </form>
            </DialogContent>
        </Dialog>
    );
};