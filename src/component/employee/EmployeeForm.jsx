import { FormButton, FormInput } from "@/component/common";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui";
import { Plus } from "lucide-react";
import React from "react";

export const EmployeeForm = (
    {
        open,
        setOpen,
        values,
        handleChange,
        handleSubmit,
        errors,
        editItem,
        handleBlur,
        touched
    }) => {
    return (

        <Dialog open={open} onOpenChange={setOpen}>
            <div className="flex justify-end py-3">
                <DialogTrigger asChild>
                    <button className="inline-flex cursor-pointer items-center gap-2 cursor-pointer rounded-md bg-[#2d94d8] px-4 py-2 text-sm font-medium text-white">
                        <Plus size={18} />
                        Add Employee
                    </button>
                </DialogTrigger>
            </div>
            <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-5xl">
                <DialogHeader className="gap-0">
                    <DialogTitle className="text-lg font-bold text-black">  Add Employee</DialogTitle>
                    <DialogDescription>
                        Manage employee details and roles
                    </DialogDescription>
                </DialogHeader>
                <div className="">
                    <form onSubmit={handleSubmit}>
                        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                            {/* Employee Name */}
                            <FormInput
                                label="Employee Name"
                                name="employeeName"
                                value={values.employeeName}
                                onChange={handleChange}
                                onBlur={handleBlur}
                                placeholder="Enter employee name"
                                error={errors.employeeName}
                                touched={touched.employeeName}
                            />

                            {/* Mobile Number */}
                            <FormInput
                                label="Mobile Number"
                                name="mobile"
                                value={values.mobile}
                                onChange={handleChange}
                                onBlur={handleBlur}
                                placeholder="Enter mobile number"
                                error={errors.mobile}
                                touched={touched.mobile}
                            />

                            {/* Role */}
                            <div>
                                <label className="mb-2 block text-sm font-semibold text-slate-900">
                                    Role
                                </label>

                                <select
                                    name="role"
                                    value={values?.role}
                                    onChange={handleChange}
                                    className="h-11 w-full rounded-lg border border-slate-300 px-3 text-sm text-slate-700 outline-none transition focus:border-[#2d94d8]"
                                >
                                    <option value="">Select role</option>
                                    <option value="manager">Manager</option>
                                    <option value="tailor">Tailor</option>
                                    <option value="sales-staff">Sales Staff</option>
                                    <option value="delivery-staff">Delivery Staff</option>
                                    <option value="cleaning-staff">Cleaning Staff</option>
                                </select>
                                {errors?.role && <p className="mt-1 text-xs text-red-500">
                                    {errors.role}
                                </p>}
                            </div>

                            {/* Salary */}
                            <div>
                                <label className="mb-2 block text-sm font-semibold text-slate-900">
                                    Monthly Salary
                                </label>

                                <input
                                    name="salary"
                                    value={values?.salary}
                                    onChange={handleChange}
                                    type="number"
                                    placeholder="Enter salary"
                                    className="h-11 w-full rounded-lg border border-slate-300 px-3 text-sm outline-none transition focus:border-[#2d94d8]"
                                />
                                {errors?.salary && <p className="mt-1 text-xs text-red-500">
                                    {errors.salary}
                                </p>}
                            </div>

                            {/* Joining Date */}
                            <div>
                                <label className="mb-2 block text-sm font-semibold text-slate-900">
                                    Joining Date
                                </label>

                                <input
                                    name="joiningDate"
                                    value={values?.joiningDate}
                                    onChange={handleChange}
                                    type="date"
                                    className="h-11 w-full rounded-lg border border-slate-300 px-3 text-sm outline-none transition focus:border-[#2d94d8]"
                                />
                                {errors?.joiningDate && <p className="mt-1 text-xs text-red-500">
                                    {errors.joiningDate}
                                </p>}
                            </div>

                            {/* Employee Status */}
                            <div>
                                <label className="mb-2 block text-sm font-semibold text-slate-900">
                                    Employee Status
                                </label>

                                <select
                                    name="status"
                                    value={values?.status}
                                    onChange={handleChange}
                                    className="h-11 w-full rounded-lg border border-slate-300 px-3 text-sm text-slate-700 outline-none transition focus:border-[#2d94d8]"
                                >
                                    <option value="">Select status</option>
                                    <option value="active">Active</option>
                                    <option value="inactive">Inactive</option>
                                    <option value="on-leave">On Leave</option>
                                </select>
                                {errors?.status && <p className="mt-1 text-xs text-red-500">
                                    {errors.status}
                                </p>}
                            </div>

                            {/* Address */}
                            <div className="md:col-span-2">
                                <label className="mb-2 block text-sm font-semibold text-slate-900">
                                    Address
                                </label>

                                <textarea
                                    name="address"
                                    value={values?.address}
                                    onChange={handleChange}
                                    rows={4}
                                    placeholder="Enter employee address"
                                    className="w-full rounded-lg border border-slate-300 px-3 py-3 text-sm outline-none transition focus:border-[#2d94d8]"
                                />
                                {errors?.address && <p className="mt-1 text-xs text-red-500">
                                    {errors.address}
                                </p>}
                            </div>

                        </div>

                        <div className="mt-6 flex">
                            <FormButton
                                type="submit"
                                title={editItem ? "Update" : "Create"}
                                className="text-white hover:bg-blue-600 mt-6 h-10 w-32 rounded-lg bg-[#2d94d8]"

                            />

                        </div>
                    </form>
                </div>
            </DialogContent>
        </Dialog>
    );
};