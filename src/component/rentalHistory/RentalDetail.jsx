import React from "react";
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogDescription,
} from "@/components/ui/dialog";

export const RentalDetail = ({
    open,
    setOpen,
    item,
}) => {
    // if (!item) return null;
console.log(open, "open");

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-4xl">
                <DialogHeader>
                    <DialogTitle className="text-xl font-bold">
                        Rental Details
                    </DialogTitle>
                    <DialogDescription>
                        Complete rental, payment and refund information.
                    </DialogDescription>
                </DialogHeader>

                <div className="space-y-5">
                    {/* Customer Details */}
                    <div className="rounded-xl border border-slate-200 bg-white p-4">
                        <h3 className="mb-4 text-base font-bold text-slate-900">
                            Customer Details
                        </h3>

                        <div className="grid grid-cols-1 gap-4 text-sm md:grid-cols-2">
                            <InfoRow label="Customer ID" value={item.customerId} />
                            <InfoRow label="Customer Name" value={item.customerName} />
                            <InfoRow label="Mobile" value={item.mobile} />
                            <InfoRow label="Address" value={item.address} />
                        </div>
                    </div>

                    {/* Outfit Details */}
                    <div className="rounded-xl border border-slate-200 bg-white p-4">
                        <h3 className="mb-4 text-base font-bold text-slate-900">
                            Outfit Details
                        </h3>

                        <div className="grid grid-cols-1 gap-4 text-sm md:grid-cols-2">
                            <InfoRow label="Outfit Name" value={item.outfitName} />
                            <InfoRow label="Outfit Code" value={item.outfitCode} />
                            <InfoRow label="Given Date" value={`${item.givenDate} ${item.givenTime}`} />
                            <InfoRow label="Return Date" value={`${item.returnDate} ${item.returnTime}`} />
                            <InfoRow label="Delivery Status" value={item.deliveryStatus} badge="blue" />
                            <InfoRow label="Return Status" value={item.returnStatus} badge="green" />
                        </div>
                    </div>

                    {/* Billing Summary */}
                    <div className="rounded-xl border border-blue-200 bg-white">
                        <div className="border-b border-blue-100 bg-blue-50 px-4 py-3">
                            <h3 className="text-base font-bold text-slate-900">
                                Billing Summary
                            </h3>
                        </div>

                        <div className="grid grid-cols-1 gap-4 p-4 text-sm md:grid-cols-2">
                            <InfoRow label="Rent Price" value={`₹${item.rentPrice || 0}`} />
                            <InfoRow label="Deposit" value={`₹${item.deposit || 0}`} />
                            <InfoRow label="Discount" value={`₹${item.discountValue || 0}`} />
                            <InfoRow label="Discount %" value={`${item.discountPercentage || 0}%`} />
                            <InfoRow label="Advance Amount" value={`₹${item.advanceAmount || 0}`} />
                            <InfoRow label="Delivery Amount" value={`₹${item.deliveryAmount || 0}`} />
                            <InfoRow label="Total Paid" value={`₹${item.paidAmount || 0}`} />
                            <InfoRow label="Payment Status" value={item.paymentStatus} badge="green" />
                        </div>
                    </div>

                    {/* Payment History */}
                    <HistoryTable
                        title="Payment History"
                        data={item.paymentHistory}
                    />

                    {/* Refund Details */}
                    <div className="rounded-xl border border-slate-200 bg-white p-4">
                        <h3 className="mb-4 text-base font-bold text-slate-900">
                            Refund Details
                        </h3>

                        <div className="grid grid-cols-1 gap-4 text-sm md:grid-cols-2">
                            <InfoRow label="Refund Amount" value={`₹${item.refundAmount || 0}`} />
                            <InfoRow label="Damage Charge" value={`₹${item.damageCharge || 0}`} />
                            <InfoRow label="Late Charge" value={`₹${item.lateCharge || 0}`} />
                            <InfoRow label="Other Charge" value={`₹${item.otherCharge || 0}`} />
                            <InfoRow label="Returned At" value={item.returnedAt} />
                        </div>
                    </div>

                    <HistoryTable
                        title="Refund History"
                        data={item.refundHistory}
                    />
                </div>
            </DialogContent>
        </Dialog>
    );
};

const InfoRow = ({ label, value, badge }) => {
    const badgeClass = {
        green: "bg-green-100 text-green-700",
        blue: "bg-blue-100 text-blue-700",
        orange: "bg-orange-100 text-orange-700",
    };

    return (
        <div>
            <p className="mb-1 text-xs font-medium text-slate-500">
                {label}
            </p>

            {badge ? (
                <span
                    className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold capitalize ${badgeClass[badge]
                        }`}
                >
                    {value || "-"}
                </span>
            ) : (
                <p className="font-semibold text-slate-900">
                    {value || "-"}
                </p>
            )}
        </div>
    );
};

const HistoryTable = ({ title, data = [] }) => {
    return (
        <div className="rounded-xl border border-slate-200 bg-white p-4">
            <h3 className="mb-4 text-base font-bold text-slate-900">
                {title}
            </h3>

            {Array.isArray(data) && data.length > 0 ? (
                <div className="overflow-x-auto">
                    <table className="w-full border-collapse text-sm">
                        <thead>
                            <tr className="border-b border-slate-200 text-left">
                                <th className="px-3 py-3 font-semibold">Type</th>
                                <th className="px-3 py-3 font-semibold">Amount</th>
                                <th className="px-3 py-3 font-semibold">Payment Mode</th>
                                <th className="px-3 py-3 font-semibold">Created At</th>
                            </tr>
                        </thead>

                        <tbody>
                            {data.map((payment, index) => (
                                <tr
                                    key={index}
                                    className="border-b border-slate-100"
                                >
                                    <td className="px-3 py-3 capitalize">
                                        {payment.type}
                                    </td>
                                    <td className="px-3 py-3 font-semibold">
                                        ₹{payment.amount}
                                    </td>
                                    <td className="px-3 py-3 capitalize">
                                        {payment.paymentMode}
                                    </td>
                                    <td className="px-3 py-3">
                                        {payment.createdAt}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            ) : (
                <p className="text-sm text-slate-500">
                    No history available.
                </p>
            )}
        </div>
    );
};