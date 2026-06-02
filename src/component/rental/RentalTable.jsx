import React from "react";
import { Pencil, Search, Trash2 } from "lucide-react";
import { RENTAL_HEADER } from "@/component/constant";
import { ActionButton, NoDataFound, Pagination } from "@/component/common";

export const RentalTable = ({ rentals, getOutfitName, handleDelete, handleEdit,


  handleSearch,
  currentPage,
  setCurrentPage,
  handleNext,
  handlePrivious,
  pages,
  // paginatedData: paginatedRentals,
  handleCategoryFilter,
  selectedCategory,
  search,
  total,
  startIndex,
  lastIndex
}) => {


  return (
    <div className="rounded-xl flex flex-col min-h-[calc(100vh-132px)] border border-slate-200 bg-white p-4">
      <div className="flex-1">
        <div className="flex flex-col gap-4 border-b border-slate-200 px-4 py-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative w-full lg:max-w-sm">
            <Search
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            />

            <input
              type="text"
              name="search"
              value={search}
              onChange={handleSearch}
              placeholder="Search customer, mobile, outfit..."
              className="h-10 w-full rounded-lg border border-slate-300 pl-10 pr-3 text-sm outline-none focus:border-blue-500"
            />
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <select
              // value={paymentStatus}
              // onChange={handlePaymentStatusFilter}
              className="h-10 rounded-lg border border-slate-300 px-3 text-sm text-slate-600 outline-none focus:border-blue-500"
            >
              <option value="">All Payments</option>
              <option value="paid">Paid</option>
              <option value="partial">Partial</option>
              <option value="pending">Pending</option>
            </select>

            <select
              // value={rentalStatus}
              // onChange={handleRentalStatusFilter}
              className="h-10 rounded-lg border border-slate-300 px-3 text-sm text-slate-600 outline-none focus:border-blue-500"
            >
              <option value="">All Status</option>
              <option value="booked">Booked</option>
              <option value="active">Active</option>
            </select>

            <select
              // value={sortValue}
              // onChange={handleSort}
              className="h-10 rounded-lg border border-slate-300 px-3 text-sm text-slate-600 outline-none focus:border-blue-500"
            >
              <option value="">Sort By</option>
              <option value="newest">Newest First</option>
              <option value="oldest">Oldest First</option>
              <option value="rent-low-high">Rent Low to High</option>
              <option value="rent-high-low">Rent High to Low</option>
              <option value="return-near">Return Date Near First</option>
            </select>
          </div>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[1200px] border-collapse text-sm">
              <thead>
                <tr className="border-b border-slate-200 text-left">
                  {RENTAL_HEADER.map((item, index) => (
                    <th key={index} className="px-3 py-5 font-semibold text-black">
                      {item}
                    </th>
                  ))}
                </tr>
              </thead>

              <tbody>
                {Array.isArray(rentals) && rentals.length > 0 ? (
                  rentals.map((item) => (
                    <tr key={item.id} className="border-b border-slate-100 text-slate-900">
                      <td className="px-3 py-4 font-semibold">{item.customerName}</td>
                      <td className="px-3 py-4">{item.mobile}</td>
                      <td className="px-3 py-4">{getOutfitName(item.outfitDocId)}</td>
                      <td className="px-3 py-4">₹{item.rentPrice}</td>
                      <td className="px-3 py-4">₹{item.deposit}</td>
                      <td className="px-3 py-4">₹{item.paidAmount}</td>
                      <td className="px-3 py-4">
                        <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700 capitalize">
                          {item.paymentStatus}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <div className="text-sm font-medium text-slate-900">
                          Date: {item.givenDate}
                        </div>

                        <div className="text-xs text-slate-500">
                          Time: {item.givenTime}
                        </div>
                      </td>

                      <td className="px-6 py-4">
                        <div className="font-medium">Date: {item.returnDate}</div>
                        <div className="text-xs text-slate-500">Time: {item.returnTime}</div>
                      </td>
                      <td className="px-3 py-4">
                        <p className="rounded-full w-fit bg-orange-100 px-3 py-1 text-xs font-semibold text-orange-700 capitalize-first">
                          {item.rentalStatus}
                        </p>
                      </td>
                      <td className="px-3 py-4">
                        <div className="flex items-center gap-3">
                          <ActionButton
                            tooltip="Edit Rental"
                            icon={<Pencil size={16} />}
                            action={() => handleEdit(item)}
                            variant="edit"
                          />
                          <ActionButton
                            variant="delete"
                            tooltip="Delete Rental"
                            icon={<Trash2 size={16} />}
                            action={() => handleDelete(item)}
                          />
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td
                      colSpan={RENTAL_HEADER.length}
                      className="py-10"
                    >
                      <NoDataFound
                        title="No Rentals Found"
                        description="There are no rental records available."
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