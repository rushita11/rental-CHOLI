import React from "react";
import { Outlet } from "react-router";
import { Sidenav } from "../component";

export const Layout = () => {
  return (
    <div className="flex bg-[#fffaf7]">
      {/* Sidebar */}
      <div className="sticky top-0 m-2 min-w-[280px]">
        <Sidenav />
      </div>

      {/* Content */}
      <div className="m-2 min-w-0 flex-1 overflow-hidden">
        <header className="flex items-center justify-between rounded-2xl border border-[#ead6cb] bg-white px-5 py-3">
          {/* Left Side */}
          <div className="flex items-center gap-4">
            <img
              src="/logo.png" // change according to your file name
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

          {/* Right Side */}
          <button className="flex items-center gap-3 rounded-xl border border-[#97002f] px-4 py-2 text-sm font-semibold text-[#97002f] transition hover:bg-[#97002f] hover:text-white">
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#97002f] text-white">
              👤
            </span>

            Admin
          </button>
        </header>

        <Outlet />
      </div>
    </div>
  );
};