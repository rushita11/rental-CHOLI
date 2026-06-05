import React from "react";
import {
  Plus,
  CalendarPlus,
  UserPlus,
  IndianRupee,
} from "lucide-react";
import { useNavigate } from "react-router";

export const QuickAction = () => {
  const QuickActionButton = ({ title, icon, path, primary }) => {
    console.log("eff", title);

    return (
      <button
        onClick={path}
        className="flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-[#ead6cb] bg-[#fffaf7] px-4 py-3 text-sm font-semibold text-slate-700 transition hover:bg-[#fff4ec] hover:text-[#97002f]">
        {icon}
        {title}
      </button>
    )
  }
  const navigate = useNavigate();
  return (
    <div className="rounded-2xl border border-[#ead6cb] bg-white p-5 ">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-lg font-bold text-[#97002f]">
          Quick Actions
        </h2>

        <span className="text-xs font-medium text-slate-500">
          Frequently Used
        </span>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <QuickActionButton
          title="Add Outfit"
          path={() => navigate('/outfit')}
          icon={<Plus size={18} />}
        />
        <QuickActionButton
          title="New Rental"
          path={() => navigate('/rental')}
          icon={<CalendarPlus size={18} />}
        />
        <QuickActionButton
          title="Add Customer"
          path={() => navigate('/customer')}
          icon={<UserPlus size={18} />}
        />
        <QuickActionButton
          title="View Payment"
          path={() => navigate('/history')}
          icon={<IndianRupee size={18} />}
        />

      </div>
    </div>
  );
};

