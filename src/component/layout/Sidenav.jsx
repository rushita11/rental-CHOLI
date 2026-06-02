import React from "react";
import { NavLink } from "react-router-dom";
import {
  Home,
  Shirt,
  CalendarDays,
  Truck,
  RotateCcw,
  History,
  Users,
  User,
  Wallet,
  FileText,
  LogOut,
} from "lucide-react";

// import logo from 'public/' // change path as per your project

const menuItems = [
  { title: "Dashboard", path: "/", icon: Home },
  { title: "Outfit Management", path: "/outfit", icon: Shirt },
  { title: "Rental Management", path: "/rental", icon: CalendarDays },
  { title: "Delivery", path: "/delivery", icon: Truck },
  { title: "Return", path: "/return", icon: RotateCcw },
  { title: "History", path: "/history", icon: History },
  { title: "Customers", path: "/customers", icon: Users },
  { title: "Employee", path: "/employee", icon: User },
  { title: "Employee Salary", path: "/employee-salary", icon: Wallet },
  { title: "Expenses", path: "/expenses", icon: FileText },
];

export const Sidenav = () => {
  return (
    <aside className="w-[280px] rounded-2xl border border-[#ead6cb] bg-[#fff4ec] px-4 py-4">
      <div className="mb-8 flex flex-col items-center border-b border-[#ead6cb] pb-6">
        <img
           src="/logo.png"
          alt="Shrijal Boutique"
          className="h-20 w-auto object-contain"
        />
      </div>

      <nav className="flex min-h-[calc(100vh-180px)] flex-col justify-between">
        <ul className="space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon;

            return (
              <li key={item.path}>
                <NavLink
                  to={item.path}
                  className={({ isActive }) =>
                    `flex items-center gap-4 rounded-xl px-3 py-2 text-sm font-semibold transition
                    ${
                      isActive
                        ? "bg-[#97002f] text-white shadow-md"
                        : "text-slate-900 hover:bg-[#f7e3da] hover:text-[#97002f]"
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      <span
                        className={`flex h-9 w-9 items-center justify-center rounded-lg
                        ${
                          isActive
                            ? "bg-white/15 text-white"
                            : "text-[#97002f]"
                        }`}
                      >
                        <Icon size={20} />
                      </span>

                      <span>{item.title}</span>
                    </>
                  )}
                </NavLink>
              </li>
            );
          })}
        </ul>

        <div className="border-t border-[#ead6cb] pt-3">
          <button className="flex w-full cursor-pointer items-center gap-4 rounded-xl px-3 py-3 text-sm font-semibold text-slate-900 transition hover:bg-[#f7e3da] hover:text-[#97002f]">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg text-[#97002f]">
              <LogOut size={20} />
            </span>
            Logout
          </button>
        </div>
      </nav>
    </aside>
  );
};