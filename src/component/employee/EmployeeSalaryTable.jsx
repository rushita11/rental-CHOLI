import React from "react";
import { Eye, Pencil, Trash2 } from "lucide-react";
import { ActionButton, SearchInput } from "@/component/common";
import { SALARY_HEADER } from "@/component/constant";



export const EmployeeSalaryTable = ({salaryData}) => {
  return (
    <div className="flex min-h-[calc(100vh-132px)] flex-col rounded-xl border border-slate-200 bg-white p-4">
      <div className="mb-4 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <SearchInput
          name="search"
          placeholder="Search employee salary..."
        />

        <button className="inline-flex h-10 cursor-pointer items-center rounded-lg bg-[#2d94d8] px-4 text-sm font-semibold text-white">
          Add Salary
        </button>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[1000px] border-collapse text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-left">
                {SALARY_HEADER.map((item) => (
                  <th key={item} className="px-3 py-5 font-semibold text-black">
                    {item}
                  </th>
                ))}
              </tr>
            </thead>

            <tbody>
              {salaryData.map((item) => {
                const pending = item.salary - item.paidAmount;

                return (
                  <tr key={item.id} className="border-b border-slate-100 text-slate-900">
                    <td className="px-3 py-4 font-semibold">{item.employeeName}</td>
                    <td className="px-3 py-4">{item.month}</td>
                    <td className="px-3 py-4">₹{item.salary}</td>
                    <td className="px-3 py-4 text-green-600">₹{item.paidAmount}</td>
                    <td className="px-3 py-4 text-orange-600">₹{pending}</td>
                    <td className="px-3 py-4 capitalize">{item.paymentMode}</td>
                    <td className="px-3 py-4">
                      <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-semibold capitalize text-green-700">
                        {item.status}
                      </span>
                    </td>
                    <td className="px-3 py-4">
                      <div className="flex gap-3">
                        <ActionButton icon={<Eye size={16} />} variant="view" tooltip="View Salary" />
                        <ActionButton icon={<Pencil size={16} />} variant="edit" tooltip="Edit Salary" />
                        <ActionButton icon={<Trash2 size={16} />} variant="delete" tooltip="Delete Salary" />
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};