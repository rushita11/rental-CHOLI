import React from "react";
import {
  Plus,
  CalendarPlus,
  UserPlus,
  IndianRupee,
} from "lucide-react";

export const QuickAction = ({ handleAddOutfit }) => {
  return (
    <div className="rounded-2xl border border-[#ead6cb] bg-white p-5 shadow-sm">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-lg font-bold text-[#97002f]">
          Quick Actions
        </h2>

        <span className="text-xs font-medium text-slate-500">
          Frequently Used
        </span>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <button
          type="button"
          onClick={handleAddOutfit}
          className="flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#97002f] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#7a0026]"
        >
          <Plus size={18} />
          Add Outfit
        </button>

        <button className="flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-[#ead6cb] bg-[#fffaf7] px-4 py-3 text-sm font-semibold text-slate-700 transition hover:bg-[#fff4ec] hover:text-[#97002f]">
          <CalendarPlus size={18} />
          New Rental
        </button>

        <button className="flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-[#ead6cb] bg-[#fffaf7] px-4 py-3 text-sm font-semibold text-slate-700 transition hover:bg-[#fff4ec] hover:text-[#97002f]">
          <UserPlus size={18} />
          Add Customer
        </button>

        <button className="flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-[#ead6cb] bg-[#fffaf7] px-4 py-3 text-sm font-semibold text-slate-700 transition hover:bg-[#fff4ec] hover:text-[#97002f]">
          <IndianRupee size={18} />
          View Payments
        </button>
      </div>
    </div>
  );
};