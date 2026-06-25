import React from "react";
import {
  CalendarDays,
  Edit3,
  KeyRound,
  Lock,
  Mail,
  Phone,
  Shield,
  ShieldCheck,
  User,
} from "lucide-react";
import { FormButton, FormInput } from "@/component/common";

export const Profile = () => {
  const user = {
    employeeName: "Admin User",
    email: "admin@gmail.com",
    mobile: "9999999999",
    role: "Admin",
    status: "Active",
    createdAt: "12 May 2025, 10:30 AM",
    updatedAt: "22 May 2025, 04:15 PM",
  };

  return (
    <div className="space-y-6">
      {/* <div>
        <h1 className="text-2xl font-bold text-[#97002f]">My Profile</h1>
        <p className="mt-1 text-sm text-slate-500">
          Manage your account details and password
        </p>
      </div> */}

      <div className="grid gap-6 xl:grid-cols-2">
        <section className="rounded-3xl border border-[#ead6cb] bg-white p-6 shadow-sm">
          <div className="mb-6 flex items-center gap-4">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#97002f]/10 text-[#97002f]">
              <User size={30} />
            </div>
            <div>
              <h2 className="text-xl font-bold text-slate-900">
                Account Information
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Your basic profile and role details.
              </p>
            </div>
          </div>

          <div className="overflow-hidden rounded-2xl border border-[#ead6cb]">
            <ProfileRow
              icon={<User size={20} />}
              label="Full Name"
              value={user.employeeName}
            />

            <ProfileRow
              icon={<Mail size={20} />}
              label="Email Address"
              value={user.email}
            />

            <ProfileRow
              icon={<Phone size={20} />}
              label="Mobile Number"
              value={user.mobile}
            />

            <ProfileRow
              icon={<ShieldCheck size={20} />}
              label="User Role"
              value={
                <span className="rounded-full bg-[#97002f]/10 px-4 py-1 text-sm font-semibold text-[#97002f]">
                  {user.role}
                </span>
              }
            />

            <ProfileRow
              icon={<CalendarDays size={20} />}
              label="Status"
              value={
                <span className="rounded-full bg-emerald-100 px-4 py-1 text-sm font-semibold text-emerald-700">
                  {user.status}
                </span>
              }
            />

            <ProfileRow
              icon={<CalendarDays size={20} />}
              label="Member Since"
              value={user.createdAt}
            />

            <ProfileRow
              icon={<Edit3 size={20} />}
              label="Last Updated"
              value={user.updatedAt}
            />
          </div>
        </section>

        <section className="rounded-3xl border border-[#ead6cb] bg-white p-6 shadow-sm">
          <div className="mb-7 flex items-center gap-4">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#97002f]/10 text-[#97002f]">
              <KeyRound size={32} />
            </div>
            <div>
              <h2 className="text-xl font-bold text-slate-900">
                Change Password
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Update your password to keep your account secure.
              </p>
            </div>
          </div>

          <form className="space-y-5">
            <FormInput
              label="Current Password"
              name="currentPassword"
              type="password"
              placeholder="Enter current password"
              width="w-full"
            />

            <FormInput
              label="New Password"
              name="newPassword"
              type="password"
              placeholder="Enter new password"
              width="w-full"
            />

            <p className="-mt-2 text-xs text-slate-500">
              Password must be at least 6 characters long.
            </p>

            <FormInput
              label="Confirm Password"
              name="confirmPassword"
              type="password"
              placeholder="Confirm new password"
              width="w-full"
            />

            <FormButton
              type="submit"
              title={
                <span className="flex items-center gap-2">
                  <Lock size={17} />
                  Update Password
                </span>
              }
              className="h-12 rounded-xl bg-[#97002f] px-8 text-white hover:bg-[#7a0026]"
            />
          </form>
        </section>
      </div>

      {/* <div className="flex items-center gap-4 rounded-2xl border border-[#ead6cb] bg-white p-5 shadow-sm">
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#97002f]/10 text-[#97002f]">
          <Shield size={22} />
        </div>
        <div>
          <p className="text-sm font-bold text-slate-900">
            Keep your account secure.
          </p>
          <p className="text-sm text-slate-500">
            Never share your password with anyone. We will never ask for your
            password.
          </p>
        </div>
      </div> */}
    </div>
  );
};

const ProfileRow = ({ icon, label, value }) => {
  return (
    <div className="flex items-center gap-4 border-b border-[#ead6cb] bg-[#fff8f4] px-4 py-3 last:border-b-0">
      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white text-[#97002f] shadow-sm">
        {icon}
      </div>

      <div className="flex-1">
        <p className="text-sm font-medium text-slate-500">{label}</p>
        <div className="mt-1 text-sm font-bold text-slate-900">{value}</div>
      </div>
    </div>
  );
};