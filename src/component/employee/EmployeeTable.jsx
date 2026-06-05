import React from "react";
import { Pencil, Trash2, Eye, Undo2 } from "lucide-react";
import {
  ActionButton,
  NoDataFound,
  Pagination,
  SearchInput,
  SortSelect,
} from "@/component/common";
import { EMPLOYEE_HEADER, EMPLOYEE_SORT_OPTIONS, STATUS_OPTIONS } from "@/component/constant";
import { getEmployeeStatusColor } from "@/helper";


export const EmployeeTable = ({
  employees,
  handleEdit,
  handleSearch,
  search,
  handleDelete,
  selectedStatus,
  handleStatusFilter,
  handlePrivious,
  handleNext,
  currentPage,
  total,
  pages,
  setCurrentPage,
  startIndex,
  lastIndex,
  handleSortBy,
  sortBy
}) => {
  return (
    <div className="flex min-h-[calc(100vh-132px)] flex-col rounded-xl border border-[#ead6cb] bg-white">
      <div className="flex-1">
        <div className="flex flex-col gap-3 p-4 md:flex-row md:items-center md:justify-between">
          <SearchInput
            name="search"
            value={search}
            onChange={handleSearch}
            placeholder="Search employee by name, mobile, role"
          />

          <div className="flex flex-col gap-3 sm:flex-row">
            <SortSelect
              value={selectedStatus}
              onChange={handleStatusFilter}
              options={STATUS_OPTIONS}
              placeholder="Sort by status"
            />

            <SortSelect
              value={sortBy}
              onChange={handleSortBy}
              options={EMPLOYEE_SORT_OPTIONS}
            />
          </div>
        </div>

        <div className="border-t border-[#ead6cb]">
          <div className="overflow-x-auto custom-scrollbar">
            <table className="w-full min-w-[1100px] border-collapse text-sm">
              <thead>
                <tr className="border-b border-slate-200 text-left">
                  {EMPLOYEE_HEADER.map((item, index) => (
                    <th
                      key={index}
                      className="px-3 py-5 text-sm font-bold tracking-wide text-[#8b0029]"
                    >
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
                      className="border-b border-slate-100 text-slate-900 transition hover:bg-[#fff8f4]"
                    >
                      <td className="whitespace-nowrap px-4 py-4">
                        <div>
                          <p className="font-semibold capitalize-first text-slate-900">
                            {item.employeeName}
                          </p>
                        </div>
                      </td>

                      <td className="whitespace-nowrap px-3 py-4 text-slate-700">
                        {item.mobile}
                      </td>

                      <td className="whitespace-nowrap px-3 py-4">
                        <span className="rounded-full bg-[#fff0f5] px-3 py-1 text-xs font-semibold capitalize text-[#8b0029]">
                          {item.role}
                        </span>
                      </td>

                      <td className="whitespace-nowrap px-3 py-4 text-slate-700">
                        ₹{item.salary}
                      </td>

                      <td className="whitespace-nowrap px-3 py-4 text-slate-700">
                        {item.joiningDate}
                      </td>

                      <td className="whitespace-nowrap px-3 py-4">
                        <span
                          className={`rounded-full px-3 py-1 text-xs font-semibold capitalize ${getEmployeeStatusColor(
                            item.status
                          )}`}
                        >
                          {item.status}
                        </span>
                      </td>

                      <td className="max-w-[250px] px-3 py-4 text-slate-700">
                        <p className="line-clamp-2">{item.address}</p>
                      </td>

                      <td className="whitespace-nowrap px-3 py-4">
                        <div className="flex items-center gap-3">
                          {/* <ActionButton
                            icon={<Eye size={16} />}
                            variant="view"
                            tooltip="View employee"
                          /> */}

                          <ActionButton
                            icon={<Pencil size={16} />}
                            tooltip="Edit employee"
                            variant="edit"
                            action={() => handleEdit(item)}
                            disabled={item?.isDeleted}
                          />

                          <ActionButton
                            icon={
                              item?.isDeleted ? (
                                <Undo2 size={16} />
                              ) : (
                                <Trash2 size={16} />
                              )
                            }
                            tooltip={
                              item?.isDeleted
                                ? "Restore employee"
                                : "Delete employee"
                            }
                            action={() => handleDelete(item)}
                            variant="delete"
                          />
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={EMPLOYEE_HEADER.length} className="py-10">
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
      <Pagination
        handleNext={handleNext}
        handlePrivious={handlePrivious}
        pages={pages}
        setCurrentPage={setCurrentPage}
        currentPage={currentPage}
        total={total}
        startIndex={startIndex}
        lastIndex={lastIndex}
      />
    </div>
  );
};