import React from "react";
import {
  Shirt,
  CheckCircle,
  Clock,
  Wrench,
  Users,
  IndianRupee,
} from "lucide-react";
import { QuickAction } from "@/component";
import { useNavigate } from "react-router";

const dashboardCards = [
  {
    title: "Total Outfits",
    value: "120",
    icon: Shirt,
    bg: "bg-blue-100",
    text: "text-blue-600",
  },
  {
    title: "Available Outfits",
    value: "85",
    icon: CheckCircle,
    bg: "bg-green-100",
    text: "text-green-600",
  },
  {
    title: "Rented Outfits",
    value: "28",
    icon: Clock,
    bg: "bg-orange-100",
    text: "text-orange-600",
  },
  {
    title: "Maintenance",
    value: "7",
    icon: Wrench,
    bg: "bg-yellow-100",
    text: "text-yellow-600",
  },
  {
    title: "Total Customers",
    value: "340",
    icon: Users,
    bg: "bg-purple-100",
    text: "text-purple-600",
  },
  {
    title: "Monthly Revenue",
    value: "₹72,500",
    icon: IndianRupee,
    bg: "bg-emerald-100",
    text: "text-emerald-600",
  },
];

export const Dashboard = () => {
  const navigate = useNavigate();
  const handleAddOutfit = () => {
    navigate('/outfit')
  }
  return (
    <div className="space-y-6">

      <div className="mt-3 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {dashboardCards.map((card) => {
          const Icon = card.icon;

          return (
            <div
              key={card.title}
              className="rounded-2xl border border-[#ead6cb] bg-white p-5 transition"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-semibold text-slate-500">
                    {card.title}
                  </p>

                  <h2 className="mt-2 text-3xl font-bold text-[#97002f]">
                    {card.value}
                  </h2>
                </div>

                <div
                  className={`flex h-14 w-14 items-center justify-center rounded-2xl ${card.bg}`}
                >
                  <Icon className={`h-7 w-7 ${card.text}`} />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
        <div className="rounded-2xl border border-[#ead6cb] bg-white p-5 shadow-sm">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-lg font-bold text-[#97002f]">
              Recent Rentals
            </h2>

            <button className="text-sm font-semibold text-[#97002f] hover:underline">
              View All
            </button>
          </div>

          <div className="space-y-3">
            {["Red Bridal Choli", "Green Lehenga", "Pink Gown"].map(
              (item, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between rounded-xl border border-[#ead6cb] bg-[#fffaf7] p-4 transition hover:bg-[#fff4ec]"
                >
                  <div>
                    <p className="text-sm font-bold text-slate-900">
                      {item}
                    </p>

                    <p className="mt-1 text-xs text-slate-500">
                      Customer: Demo Customer
                    </p>

                    <p className="mt-1 text-xs font-medium text-[#97002f]">
                      Rental ID: #RNT-00{index + 1}
                    </p>
                  </div>

                  <span className="rounded-full bg-orange-100 px-3 py-1 text-xs font-bold text-orange-600">
                    Rented
                  </span>
                </div>
              )
            )}
          </div>
        </div>

        <QuickAction handleAddOutfit={handleAddOutfit} />
      </div>
    </div>
  );
};