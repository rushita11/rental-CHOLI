import React from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";

export const RentalDetail = ({ open, setOpen, item }) => {
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="custom-scrollbar max-h-[90vh] overflow-y-auto rounded-2xl border border-[#ead6cb] bg-white p-0 sm:max-w-4xl">
        <DialogHeader className="border-b border-[#ead6cb] bg-[#fff8f4] px-5 py-4">
          <DialogTitle className="text-xl font-bold text-[#97002f]">
            Rental Details
          </DialogTitle>

          <DialogDescription className="text-sm text-slate-600">
            Complete rental, payment and refund information.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-5 p-5">
          <DetailSection title="Customer Details">
            <div className="grid grid-cols-1 gap-4 text-sm md:grid-cols-2">
              <InfoRow label="Customer ID" value={item.customerId} />
              <InfoRow label="Customer Name" value={item.customerName} />
              <InfoRow label="Mobile" value={item.mobile} />
              <InfoRow label="Address" value={item.address} />
            </div>
          </DetailSection>

          <DetailSection title="Outfit Details">
            <div className="grid grid-cols-1 gap-4 text-sm md:grid-cols-2">
              <InfoRow label="Outfit Name" value={item.outfitName} />
              <InfoRow label="Outfit Code" value={item.outfitCode} />
              <InfoRow
                label="Given Date"
                value={`${item.givenDate} ${item.givenTime}`}
              />
              <InfoRow
                label="Return Date"
                value={`${item.returnDate} ${item.returnTime}`}
              />
              <InfoRow
                label="Delivery Status"
                value={item.deliveryStatus}
                badge="blue"
              />
              <InfoRow
                label="Return Status"
                value={item.returnStatus}
                badge="green"
              />
            </div>
          </DetailSection>

          <DetailSection title="Billing Summary">
            <div className="grid grid-cols-1 gap-4 text-sm md:grid-cols-2">
              <InfoRow label="Rent Price" value={`₹${item.rentPrice || 0}`} />
              <InfoRow label="Deposit" value={`₹${item.deposit || 0}`} />
              <InfoRow label="Discount" value={`₹${item.discountValue || 0}`} />
              <InfoRow
                label="Discount %"
                value={`${item.discountPercentage || 0}%`}
              />
              <InfoRow
                label="Advance Amount"
                value={`₹${item.advanceAmount || 0}`}
                valueClassName="text-green-700"
              />
              <InfoRow
                label="Delivery Amount"
                value={`₹${item.deliveryAmount || 0}`}
                valueClassName="text-green-700"
              />
              <InfoRow
                label="Total Paid"
                value={`₹${item.paidAmount || 0}`}
                valueClassName="text-green-700"
              />
              <InfoRow
                label="Payment Status"
                value={item.paymentStatus}
                badge="green"
              />
            </div>
          </DetailSection>

          <HistoryTable title="Payment History" data={item.paymentHistory} />

          <DetailSection title="Refund Details">
            <div className="grid grid-cols-1 gap-4 text-sm md:grid-cols-2">
              <InfoRow
                label="Refund Amount"
                value={`₹${item.refundAmount || 0}`}
                valueClassName="text-green-700"
              />
              <InfoRow
                label="Damage Charge"
                value={`₹${item.damageCharge || 0}`}
                valueClassName="text-red-600"
              />
              <InfoRow
                label="Late Charge"
                value={`₹${item.lateCharge || 0}`}
                valueClassName="text-red-600"
              />
              <InfoRow
                label="Other Charge"
                value={`₹${item.otherCharge || 0}`}
                valueClassName="text-red-600"
              />
              <InfoRow label="Returned At" value={item.returnedAt} />
            </div>
          </DetailSection>

          <HistoryTable title="Refund History" data={item.refundHistory} />
        </div>
      </DialogContent>
    </Dialog>
  );
};

const DetailSection = ({ title, children }) => {
  return (
    <div className="overflow-hidden rounded-xl border border-[#ead6cb] bg-white">
      <div className="border-b border-[#ead6cb] bg-[#fff8f4] px-4 py-3">
        <h3 className="text-base font-bold text-[#97002f]">{title}</h3>
      </div>

      <div className="p-4">{children}</div>
    </div>
  );
};

const InfoRow = ({ label, value, badge, valueClassName = "" }) => {
  const badgeClass = {
    green: "bg-green-50 text-green-700 border border-green-200",
    blue: "bg-blue-50 text-blue-700 border border-blue-200",
    orange: "bg-orange-50 text-orange-700 border border-orange-200",
  };

  return (
    <div>
      <p className="mb-1 text-xs font-medium text-slate-500">{label}</p>

      {badge ? (
        <span
          className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold capitalize ${
            badgeClass[badge]
          }`}
        >
          {value || "-"}
        </span>
      ) : (
        <p className={`font-semibold text-slate-900 ${valueClassName}`}>
          {value || "-"}
        </p>
      )}
    </div>
  );
};

const HistoryTable = ({ title, data = [] }) => {
  return (
    <div className="overflow-hidden rounded-xl border border-[#ead6cb] bg-white">
      <div className="border-b border-[#ead6cb] bg-[#fff8f4] px-4 py-3">
        <h3 className="text-base font-bold text-[#97002f]">{title}</h3>
      </div>

      {Array.isArray(data) && data.length > 0 ? (
        <div className="overflow-x-auto custom-scrollbar">
          <table className="w-full min-w-[700px] border-collapse text-sm">
            <thead>
              <tr className="border-b border-[#ead6cb] text-left">
                <th className="px-3 py-4 text-sm font-bold uppercase tracking-wide text-[#8b0029]">
                  Type
                </th>
                <th className="px-3 py-4 text-sm font-bold uppercase tracking-wide text-[#8b0029]">
                  Amount
                </th>
                <th className="px-3 py-4 text-sm font-bold uppercase tracking-wide text-[#8b0029]">
                  Payment Mode
                </th>
                <th className="px-3 py-4 text-sm font-bold uppercase tracking-wide text-[#8b0029]">
                  Created At
                </th>
              </tr>
            </thead>

            <tbody>
              {data.map((payment, index) => (
                <tr
                  key={index}
                  className="border-b border-slate-100 transition hover:bg-[#fff8f4]"
                >
                  <td className="px-3 py-4 capitalize text-slate-700">
                    {payment.type}
                  </td>

                  <td className="px-3 py-4 font-semibold text-slate-900">
                    ₹{payment.amount}
                  </td>

                  <td className="px-3 py-4 capitalize text-slate-700">
                    {payment.paymentMode}
                  </td>

                  <td className="px-3 py-4 text-slate-700">
                    {payment.createdAt}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <p className="p-4 text-sm text-slate-500">No history available.</p>
      )}
    </div>
  );
};