import { Info } from "lucide-react";
import React from "react";

export const BillingSummary = ({
    rentPrice,
    discountAmount,
    paidAmount,
    durationDays,
    payableRent,
    pendingRent,
    totalAmountToCollect,
    securityDeposit,
}) => {


    const SummaryRow = ({ label, value, valueClass = "" }) => {
        return (
            <div className="flex justify-between gap-4">
                <span className="text-slate-700">{label}</span>
                <span className={`font-semibold ${valueClass}`}>{value}</span>
            </div>
        );
    };

    const Divider = () => {
        return <hr className="border-[#ead6cb]" />;
    };
    return (
        <div className=" lg:border-l lg:border-[#ead6cb] lg:pl-6">
            <div className="sticky space-y-4 top-[20px]">
                <div className="overflow-hidden rounded-2xl border border-[#ead6cb] bg-white">
                    <div className="border-b border-[#ead6cb] bg-[#fff4ec] px-5 py-4">
                        <h3 className="text-base font-bold text-[#97002f]">
                            Billing Summary
                        </h3>
                    </div>

                    <div className="space-y-4 px-5 py-5 text-sm">
                        <SummaryRow label="Rent Price" value={`₹${rentPrice}`} />

                        <SummaryRow label="No. of Days" value={durationDays} />

                        <Divider />

                        <SummaryRow label="Rent Total" value={`₹${rentPrice || 0}`} />

                        <SummaryRow
                            label="Discount"
                            value={`- ₹${discountAmount || 0}`}
                            valueClass="text-red-600"
                        />

                        <SummaryRow
                            label="Payable Rent"
                            value={`₹${payableRent || 0}`}
                            valueClass="font-bold text-[#97002f]"
                        />

                        <Divider />

                        <SummaryRow
                            label="Paid / Advance"
                            value={`- ₹${paidAmount || 0}`}
                            valueClass="text-green-700"
                        />

                        <SummaryRow
                            label="Pending Rent"
                            value={`₹${pendingRent || 0}`}
                            valueClass="font-bold text-orange-600"
                        />

                        <Divider />

                        <SummaryRow
                            label="Security Deposit"
                            value={`₹${securityDeposit || 0}`}
                            valueClass="font-semibold text-slate-900"
                        />
                    </div>

                    <div className="flex items-center justify-between border-t border-[#ead6cb] bg-[#fff4ec] px-5 py-4">
                        <span className="flex items-center gap-1 text-sm font-bold text-[#97002f]">
                            Total Amount To Collect
                            <Info size={15} />
                        </span>

                        <span className="text-xl font-bold text-[#97002f]">
                            ₹{totalAmountToCollect || 0}
                        </span>
                    </div>
                </div>

                <div className="rounded-2xl border border-[#ead6cb] bg-[#fffaf7] px-5 py-4">
                    <div className="mb-2 flex items-center gap-2 font-bold text-[#97002f]">
                        <Info size={17} />
                        Note
                    </div>

                    <p className="text-sm leading-6 text-slate-700">
                        Security deposit will be refunded after the outfit is returned in good
                        condition.
                    </p>
                </div>
            </div>
        </div>
    );
};

