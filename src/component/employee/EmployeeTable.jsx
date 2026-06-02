import React from "react";
import { Pencil, Trash2, Eye, Search, Undo2 } from "lucide-react";
import { ActionButton, NoDataFound } from "@/component/common";
import { EMPLOYEE_HEADER } from "@/component/constant";
import { getEmployeeStatusColor, getStatusColor } from '@/helper/statusHelper';

export const EmployeeTable = ({ employees, handleEdit, handleSearchChange, search, handleDelete }) => {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4">
      <div className="overflow-x-auto">
        <div className="flex-1">
          <div className="flex  flex-col gap-3 md:flex-row md:items-center md:justify-between mb-4">
            {/* Search */}
            <div className="relative w-full md:max-w-sm">
              <Search
                size={18}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              />
              <input
                value={search}
                // name= "search"
                onChange={handleSearchChange}
                type="text"
                placeholder="Search outfit..."
                className="h-10 w-full rounded-lg border border-slate-300 pl-10 pr-3 text-sm outline-none focus:border-blue-500"
              />
            </div>

            {/* Filters */}
            <div className="flex flex-col gap-3 sm:flex-row">
              <select className="h-10 rounded-lg border border-slate-300 px-3 text-sm text-slate-600 outline-none focus:border-blue-500">
                <option value="">All Status</option>
                <option value="available">Available</option>
                <option value="rented">Rented</option>
                <option value="maintenance">Maintenance</option>
              </select>
            </div>
          </div>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white">
          <div className="overflow-x-auto custom-scrollbar">
            <table className="w-full min-w-max border-collapse text-sm">
              <thead>
                <tr className="border-b border-slate-200 text-left">
                  {EMPLOYEE_HEADER.map((item, index) => (
                    <th key={index} className="px-3 py-5 font-semibold text-black">
                      {item}
                    </th>
                  ))}
                </tr>
              </thead>

              <tbody>
                {employees?.length > 0 ? (
                  employees.map((item) => (
                    <tr
                      key={item.id}
                      className="border-b border-slate-100 text-slate-700 hover:bg-slate-50"
                    >
                      <td className="whitespace-nowrap px-3 py-4 font-medium text-slate-900 capitalize-first">
                        {item.employeeName}
                      </td>
                      <td className="whitespace-nowrap px-3 py-4">
                        {item.mobile}
                      </td>
                      <td className="whitespace-nowrap px-3 py-4 capitalize">
                        {item.role}
                      </td>
                      <td className="whitespace-nowrap px-3 py-4">
                        ₹{item.salary}
                      </td>
                      <td className="whitespace-nowrap px-3 py-4">
                        {item.joiningDate}
                      </td>
                      <td className="whitespace-nowrap px-3 py-4">
                        <span
                          className={`rounded-full px-3 py-1 text-xs font-semibold capitalize
                      ${getEmployeeStatusColor(item.status)
                            }`}
                        >
                          {item.status}
                        </span>
                      </td>
                      <td className="max-w-[250px] px-3 py-4">
                        <p className="line-clamp-2">
                          {item.address}
                        </p>
                      </td>

                      <td className="whitespace-nowrap px-3 py-4">
                        <div className="flex items-center gap-2">
                          <ActionButton
                            icon={<Eye size={16} />}
                            variant="view"
                            tooltip="View employee"
                            className="text-blue-600 bg-blue-50  border-blue-200 hover:bg-blue-100"
                          />
                          <ActionButton
                            icon={<Pencil size={16} />}
                            tooltip="Edit employee"
                            variant="edit"
                            action={() => handleEdit(item)}
                            className="border-green-200 bg-green-50 text-green-600 hover:bg-green-100"
                          />
                          <ActionButton
                            icon={item?.isDeleted ? <Undo2 size={16} /> : <Trash2 size={16} />}
                            tooltip="Delete employee"
                            action={() => handleDelete(item)}
                            variant="delete"
                          // className="border-red-200 bg-red-50 hover:bg-red-100 text-red-500"
                          />
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td
                      colSpan={EMPLOYEE_HEADER.length}
                      className="py-10"
                    >
                      <NoDataFound
                        title="No Employees Found"
                        description="No employee records are available. Add an employee to get started."
                      />
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};