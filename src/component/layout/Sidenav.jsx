import React, { useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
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
  ChevronDown,
} from "lucide-react";
import { toast } from "sonner";
import { auth } from "@/firebase/firebaseConfig";
import { signOut } from "firebase/auth";

const menuItems = [
  { title: "Dashboard", path: "/", icon: Home },

  { title: "Outfit Management", path: "/outfit", icon: Shirt },

  {
    title: "Rent",
    icon: CalendarDays,
    children: [
      { title: "Rental Management", path: "/rental", icon: CalendarDays },
      { title: "Delivery", path: "/delivery", icon: Truck },
      { title: "Return", path: "/return", icon: RotateCcw },
      { title: "History", path: "/history", icon: History },
    ],
  },

  { title: "Customers", path: "/customers", icon: Users },

  {
    title: "Employee",
    icon: User,
    children: [
      { title: "Employee List", path: "/employee", icon: User },
      // { title: "Employee Salary", path: "/employee-salary", icon: Wallet },
    ],
  },

  // { title: "Expenses", path: "/expenses", icon: FileText },
];
export const Sidenav = () => {
  const [openMenu, setOpenMenu] = useState("");
  const location = useLocation();

  const handleLogout = async () => {
    console.log("function call");

    try {
      const res = await signOut(auth);
      console.log(res, "reeeeee");


    } catch (error) {
      console.log(error, "err");
      toast.error(error.message, "Failed to logout");

    }
  }
  return (
    <aside className="w-[250px] sticky min-h-[calc(100vh-20px)] top-3 rounded-2xl border border-[#ead6cb] bg-[#fff4ec] py-2">
      <div className="mb-5 flex flex-col items-center border-b border-[#ead6cb] pb-6">
        <img
          src="/logo.png"
          alt="Shrijal Boutique"
          className="h-20 w-auto object-contain"
        />
      </div>

      <nav className="flex min-h-[calc(100vh-165px)] flex-col justify-between ">
        <ul className="space-y-2 max-h-[calc(100vh-240px)] overflow-auto custom-scrollbar  px-2 mr-1">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const hasChildren = item.children?.length > 0;

            const isChildActive = item.children?.some(
              (child) => location.pathname === child.path
            );

            if (hasChildren) {
              return (
                <li key={item.title}>
                  <button
                    type="button"
                    onClick={() =>
                      setOpenMenu(openMenu === item.title ? "" : item.title)
                    }
                    className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-sm font-semibold transition ${isChildActive
                      ? "bg-[#97002f] text-white shadow-md"
                      : "text-slate-900 hover:bg-[#f7e3da] hover:text-[#97002f]"
                      }`}
                  >
                    <span className="flex items-center gap-4">
                      <span
                        className={`flex h-9 w-9 items-center justify-center rounded-lg ${isChildActive ? "bg-white/15 text-white" : "text-[#97002f]"
                          }`}
                      >
                        <Icon size={20} />
                      </span>
                      {item.title}
                    </span>

                    <ChevronDown
                      size={18}
                      className={`transition ${isChildActive ? "text-white" : "text-[#97002f]"} ${openMenu === item.title ? "rotate-180" : ""
                        }`}
                    />
                  </button>

                  {openMenu === item.title && (
                    <ul className="mt-2 space-y-1 pl-6">
                      {item.children.map((child) => {
                        const ChildIcon = child.icon;
                        return (
                          <li key={child.path}>
                            <NavLink
                              to={child.path}
                              className={({ isActive }) =>
                                `flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-semibold transition ${isActive
                                  ? "bg-[#97002f] text-white"
                                  : "text-slate-700 hover:bg-[#f7e3da] hover:text-[#97002f]"
                                }`
                              }
                            >
                              {({ isActive }) => (
                                <>
                                  <ChildIcon
                                    size={17}
                                    className={isActive ? "text-white" : "text-[#97002f]"}
                                  />
                                  {child.title}
                                </>
                              )}
                            </NavLink>
                          </li>
                        );
                      })}
                    </ul>
                  )}
                </li>
              );
            }

            return (
              <li key={item.path}>
                <NavLink
                  to={item.path}
                  end={item.path === "/"}
                  className={({ isActive }) =>
                    `flex items-center gap-4 rounded-xl px-3 py-2 text-sm font-semibold transition ${isActive
                      ? "bg-[#97002f] text-white shadow-md"
                      : "text-slate-900 hover:bg-[#f7e3da] hover:text-[#97002f]"
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      <span
                        className={`flex h-9 w-9 items-center justify-center rounded-lg ${isActive ? "bg-white/15 text-white" : "text-[#97002f]"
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
          <button onClick={handleLogout} className="flex w-full cursor-pointer items-center gap-4 rounded-xl px-3 py-3 text-sm font-semibold text-slate-900 transition hover:bg-[#f7e3da] hover:text-[#97002f]">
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