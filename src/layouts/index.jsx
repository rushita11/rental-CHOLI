import React from "react";
import { Outlet, useLocation } from "react-router";
import { Sidenav } from "../component";
import { PersonStandingIcon, User } from "lucide-react";
import { getLoggedInUser } from "@/helper/authHelper";
const PAGE_INFO = {
  "/": {
    title: "Dashboard",
    subtitle: "Overview of boutique rentals and business summary",
  },
  "/outfit": {
    title: "Outfit Management",
    subtitle: "Manage boutique outfits, rent price and availability",
  },
  "/rental": {
    title: "Rental Management",
    subtitle: "Create and manage customer rental bookings",
  },
  "/delivery": {
    title: "Delivery Management",
    subtitle: "Track pending and completed outfit deliveries",
  },
  "/return": {
    title: "Return Management",
    subtitle: "Manage outfit returns, refunds and extra charges",
  },
  "/customers": {
    title: "Customer Management",
    subtitle: "Manage customer details and rental history",
  },
  "/history": {
    title: "Rental History",
    subtitle: "View completed rentals and print invoices",
  },
  "/employee": {
    title: "Employee Management",
    subtitle: "Manage staff details, roles and permissions",
  },
};
export const Layout = () => {
  const loggedInUser = getLoggedInUser();
  console.log(loggedInUser, "fffffffff");
  const location = useLocation();
  console.log(location, "c");

  const currentPage = PAGE_INFO[location.pathname] || {
    title: "Shrijal Boutique",
    subtitle: "Boutique Management System",
  };

  return (
    <div className="flex min-h-[100vh] bg-[#fffaf7]">
      <div className="m-2">
        <Sidenav />
      </div>
      <div className="m-2 ml-0 min-w-0 flex-1 overflow-hidden">
        <header className="flex items-center justify-between rounded-2xl border border-[#ead6cb] bg-white px-5 py-3">
          <div className="flex items-center gap-4">
            {/* <img
              src="/logo.png"
              alt="Shrijal Boutique"
              className="h-12 w-auto object-contain"
            /> */}
            <div>
              <h1 className="m-0 text-2xl font-bold text-[#97002f]">
                {currentPage.title}
              </h1>
              <p className="text-sm text-slate-500">
                {currentPage.subtitle}
              </p>
            </div>
          </div>
          <button className="flex items-center gap-3 rounded-xl border border-[#97002f] px-4 py-2 text-sm font-semibold text-[#97002f] transition hover:bg-[#97002f] hover:text-white">
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#97002f] text-white">
              <User size={18} />
            </span>
            {loggedInUser.employeeName}
          </button>
        </header>
        <Outlet />
      </div>
    </div>
  );
};