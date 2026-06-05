import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Mail, MapPin, Phone, User, Wallet, X } from "lucide-react";
import React from "react";

export const CustomerDetail = ({
  open,
  customer,
  setOpen,
  getCustomerSummary,
}) => {
  const customerSummary = getCustomerSummary(customer);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="rounded-2xl border border-[#ead6cb] bg-white p-0 sm:max-w-2xl">
        <DialogHeader className="border-b border-[#ead6cb] px-5 py-4">
          <DialogTitle className="text-lg font-bold text-[#8b0029]">
            Customer Details
          </DialogTitle>
        </DialogHeader>

        <div className="p-5">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            <DetailCard
              icon={<User size={22} />}
              label="Customer Name"
              value={customer?.customerName}
            />

            <DetailCard
              icon={<Phone size={22} />}
              label="Mobile"
              value={customer?.mobile}
            />

            <DetailCard
              icon={<Mail size={22} />}
              label="Email"
              value={customer?.email || "-"}
            />
          </div>

          <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
            <DetailCard
              icon={<MapPin size={22} />}
              label="Address"
              value={customer?.address || "-"}
            />

            <DetailCard
              icon={<Wallet size={22} />}
              label="Pending Amount"
              value={`₹${customerSummary?.totalPending || 0}`}
              valueClassName="text-red-500"
            />
          </div>

          <div className="mt-5 overflow-hidden rounded-xl border border-[#ead6cb]">
            <div className="border-b border-[#ead6cb] bg-[#fff8f4] px-4 py-3">
              <h3 className="font-bold text-[#8b0029]">Rental Summary</h3>
            </div>

            <div className="grid grid-cols-3 text-center">
              <SummaryItem
                value={customerSummary?.totalRentals || 0}
                label="Total Rentals"
              />

              <SummaryItem
                value={customerSummary?.activeRentals || 0}
                label="Active Rentals"
                className="border-x border-[#ead6cb]"
              />

              <SummaryItem
                value={customerSummary?.completedRentals || 0}
                label="Completed"
              />
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

const DetailCard = ({ icon, label, value, valueClassName = "" }) => {
  return (
    <div className="rounded-xl border border-[#ead6cb] bg-[#fffdfb] p-4 transition hover:bg-[#fff8f4]">
      <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-[#fff0f5] text-[#8b0029]">
        {icon}
      </div>

      <p className="text-xs font-medium text-slate-500">{label}</p>

      <h3 className={`mt-1 font-bold text-slate-900 ${valueClassName}`}>
        {value || "-"}
      </h3>
    </div>
  );
};

const SummaryItem = ({ value, label, className = "" }) => {
  return (
    <div className={`p-4 ${className}`}>
      <p className="text-xl font-bold text-slate-900">{value}</p>
      <p className="mt-1 text-xs text-slate-500">{label}</p>
    </div>
  );
};