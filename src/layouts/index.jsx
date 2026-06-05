import React from "react";
import { Outlet } from "react-router";
import { Sidenav } from "../component";
import { PersonStandingIcon, User } from "lucide-react";

export const Layout = () => {
  return (
    <div className="flex min-h-[100vh] bg-[#fffaf7]">
      <div className="sticky top-0 m-2">
        <Sidenav />
      </div>

      <div className="m-2 ml-0 min-w-0 flex-1 overflow-hidden">
        <header className="flex items-center justify-between rounded-2xl border border-[#ead6cb] bg-white px-5 py-3">
          <div className="flex items-center gap-4">
            <img
              src="/logo.png"
              alt="Shrijal Boutique"
              className="h-12 w-auto object-contain"
            />
            <div>
              <h1 className="m-0 text-2xl font-bold text-[#97002f]">
                Shrijal Boutique
              </h1>
              <p className="text-sm text-slate-500">
                Boutique Management System
              </p>
            </div>
          </div>
          <button className="flex items-center gap-3 rounded-xl border border-[#97002f] px-4 py-2 text-sm font-semibold text-[#97002f] transition hover:bg-[#97002f] hover:text-white">
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#97002f] text-white">
             <User size={18} />
            </span>
            Admin
          </button>
        </header>

        <Outlet />
      </div>
    </div>
  );
};