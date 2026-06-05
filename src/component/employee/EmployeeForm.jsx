import { FormButton, FormInput, FormSelect } from "@/component/common";
import { ROLE_OPTIONS, STATUS_OPTIONS } from "@/component/constant";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui";
import { LoaderCircle, Plus } from "lucide-react";
import React from "react";

export const EmployeeForm = ({
    open,
    setOpen,
    values,
    handleChange,
    handleSubmit,
    errors,
    handleBlur,
    touched,
    handleEmployeeName,
    loading,
    handleEmployeeModal,
    editId
}) => {
    return (
        <Dialog open={open} onOpenChange={handleEmployeeModal}>
            <div className="flex justify-end py-3">
                <DialogTrigger asChild>
                    <button className="inline-flex cursor-pointer items-center gap-2 rounded-md bg-[#97002f] px-4 py-2 text-sm font-medium text-white">
                        <Plus size={18} />
                        Add Employee
                    </button>
                </DialogTrigger>
            </div>

            <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-4xl">
                <DialogHeader className="gap-0">
                    <DialogTitle className="text-2xl font-bold text-[#97002f]">
                        Add Employee
                    </DialogTitle>

                    <DialogDescription>
                        Manage employee details and roles
                    </DialogDescription>
                </DialogHeader>

                <form onSubmit={handleSubmit}>
                    <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                        <div className="flex gap-2">
                            <FormInput
                                readOnly
                                label="Employee Code"
                                name="employeeCode"
                                value={values.employeeCode}
                                width="w-40"
                            />
                            <FormInput
                                label="Employee Name"
                                name="employeeName"
                                value={values.employeeName}
                                onChange={handleEmployeeName}
                                onBlur={handleBlur}
                                placeholder="Enter employee name"
                                error={errors.employeeName}
                                touched={touched.employeeName}
                            />
                        </div>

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
                        <FormInput
                            label="Email"
                            name="email"
                            value={values.email}
                            onChange={handleChange}
                            onBlur={handleBlur}
                            placeholder="Enter youe email"
                            error={errors.email}
                            touched={touched.email}
                        />

                        <FormSelect
                            label="Role"
                            name="role"
                            value={values.role}
                            onChange={handleChange}
                            onBlur={handleBlur}
                            options={ROLE_OPTIONS}
                            error={errors.role}
                            touched={touched.role}
                        />

                        <FormInput
                            label="Monthly Salary"
                            name="salary"
                            type="text"
                            value={values.salary}
                            onChange={handleChange}
                            onBlur={handleBlur}
                            placeholder="Enter salary"
                            error={errors.salary}
                            touched={touched.salary}
                        />

                        <FormInput
                            label="Joining Date"
                            name="joiningDate"
                            type="date"
                            value={values.joiningDate}
                            onChange={handleChange}
                            onBlur={handleBlur}
                            error={errors.joiningDate}
                            touched={touched.joiningDate}
                        />

                        <FormSelect
                            label="Employee Status"
                            name="status"
                            value={values.status}
                            onChange={handleChange}
                            onBlur={handleBlur}
                            options={STATUS_OPTIONS}
                            error={errors.status}
                            touched={touched.status}
                        />

                        <div className="md:col-span-2">
                            <FormInput
                                label="Address"
                                name="address"
                                value={values.address}
                                onChange={handleChange}
                                onBlur={handleBlur}
                                placeholder="Enter employee address"
                                error={errors.address}
                                touched={touched.address}
                            />
                        </div>
                    </div>

                    <div className="flex">
                        <FormButton
                            type="submit"
                            disabled={loading}
                            title={loading ? <LoaderCircle size={18} className="animate-spin" /> : editId ? "Update" : "Create"}
                            className="mt-6 h-11 w-32 rounded-xl bg-[#97002f] text-white hover:bg-[#7a0026]"
                        />
                    </div>
                </form>
            </DialogContent>
        </Dialog>
    );
};