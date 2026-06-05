import React, { useEffect, useState } from "react";
import {
  Shirt,
  CheckCircle,
  Clock,
  Wrench,
  Users,
  IndianRupee,
} from "lucide-react";
import { QuickAction } from "@/component";
import { toast } from "sonner";
import { getCustomers, getOutfits, getRental } from "@/services";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";
import { useNavigate } from "react-router";

export const Dashboard = () => {
  const [customers, setCustomers] = useState([]);
  const [outfits, setOutfits] = useState([]);
  const [rentals, setRentals] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate()
  const fetchDashboardData = async () => {
    try {
      setLoading(true)
      const [rentalData, outfitData, customerData] = await Promise.all([
        getRental(),
        getOutfits(),
        getCustomers()
      ]);
      setOutfits(outfitData || []);
      setRentals(rentalData || []);
      setCustomers(customerData || [])
    }
    catch (error) {
      console.log("Failed to load data" || error.message);
      toast.error(error.message || "Failed to load dashboard data");
    } finally {
      setLoading(false);
    }
  }

  const totalOutfits = outfits.filter((item) => !item.isDeleted).length || 0;
  const totalCustomers = customers.filter((item) => !item.isDeleted).length || 0;
  const totalRentals = rentals.filter((item) => !item.isDeleted).length || 0;
  const totalMaintainanceOutfit = outfits.filter((item) => item.status === "maintenance").length || 0;
  const totalActiveOutfit = outfits.filter((item) => !item.isDeleted && item.status === "active").length;
  const recentRental = [...rentals].filter((item) => !item.isDeleted).sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)).slice(0, 3);

  const dashboardCards = [
    {
      title: "Total Outfits",
      value: totalOutfits,
      icon: Shirt,
      bg: "bg-blue-100",
      text: "text-blue-600",
    },
    {
      title: "Available Outfits",
      value: totalActiveOutfit,
      icon: CheckCircle,
      bg: "bg-green-100",
      text: "text-green-600",
    },
    {
      title: "Rented Outfits",
      value: totalRentals,
      icon: Clock,
      bg: "bg-orange-100",
      text: "text-orange-600",
    },
    {
      title: "Maintenance",
      value: totalMaintainanceOutfit,
      icon: Wrench,
      bg: "bg-yellow-100",
      text: "text-yellow-600",
    },
    {
      title: "Total Customers",
      value: totalCustomers,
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

  useEffect(() => {
    fetchDashboardData();
  }, []);


  return (
    <div className="space-y-6">
      <div className="mt-3 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {loading ? (
          [...Array(6)].map((_, i) => (
            <div
              key={i}
              className="rounded-2xl border border-[#ead6cb] bg-white p-3 transition"
            >
              <Skeleton className="h-[60px]" baseColor="#f3e8df"
                highlightColor="#faf5f1" />
            </div>
          ))

        ) : (
          dashboardCards.map((card, index) => {
            const Icon = card.icon;
            return (
              <div
                key={index}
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
          })
        )}
        { }
      </div>

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
        <div className="rounded-2xl border border-[#ead6cb] bg-white p-5 ">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-lg font-bold text-[#97002f]">
              Recent Rentals
            </h2>
            <button onClick={() => navigate('/rental')} className="cursor-pointer text-sm font-semibold text-[#97002f]">
              View All
            </button>
          </div>

          <div className="space-y-3">
            {loading ? (
              [...Array(3)].map((_, i) => (
                <div key={i} className="rounded-xl border border-[#ead6cb] bg-[#fffaf7] p-4 transition hover:bg-[#fff4ec]">
                  <Skeleton className="h-[30px]" baseColor="#f3e8df"
                    highlightColor="#faf5f1" />
                </div>
              ))

            ) : (
              recentRental.length > 0 ? (
                recentRental.map(
                  (item, index) => (
                    <div key={index} className="flex items-center justify-between rounded-xl border border-[#ead6cb] bg-[#fffaf7] p-4 transition hover:bg-[#fff4ec]">
                      <div>
                        <p className="text-sm font-bold text-slate-900">
                          {item.outfitName}
                        </p>
                        <p className="mt-1 text-xs text-slate-500">
                          Customer: {item.customerName}
                        </p>
                        <p className="mt-1 text-xs font-medium text-[#97002f]">
                          Outfit Code: {item?.outfitCode}
                        </p>
                      </div>
                      <span className="rounded-full bg-orange-100 px-3 py-1 text-xs font-bold text-orange-600 capitalize">
                        {item?.rentalStatus}
                      </span>
                    </div>
                  )
                )
              ) : (
                <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-[#ead6cb] py-10">
                  <Shirt className="h-12 w-12 text-slate-300" />

                  <h3 className="mt-3 text-base font-semibold text-slate-700">
                    No Rentals Yet
                  </h3>

                  <p className="mt-1 text-sm text-slate-500">
                    Start by creating your first rental booking.
                  </p>

                  <button
                    onClick={() => navigate("/rental")}
                    className="mt-4 rounded-lg bg-[#97002f] px-4 py-2 text-sm font-medium text-white"
                  >
                    Create Rental
                  </button>
                </div>
              )
            )}
          </div>
        </div>
        <QuickAction />
      </div>
    </div>
  );
};