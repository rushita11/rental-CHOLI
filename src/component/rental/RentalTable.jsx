import React from "react";
import { Pencil, Plus, Search, Trash2 } from "lucide-react";
import { RENTAL_HEADER, SORT_OPTIONS } from "@/component/constant";
import { ActionButton, FormButton, NoDataFound, Pagination, SearchInput, SortSelect, TableSkeleton } from "@/component/common";
import { canAccessAction } from "@/helper";
import { getLoggedInUserRole } from "@/helper/authHelper";

export const RentalTable = ({
  rentals,
  getOutfitName,
  handleDelete,
  handleEdit,
  handleSearch,
  currentPage,
  setCurrentPage,
  handleNext,
  handlePrivious,
  pages,
  search,
  total,
  startIndex,
  lastIndex,
  handleSortBy,
  sortBy,
  loading,
  limit,
  handleRental
}) => {
  const role = getLoggedInUserRole();
  return (
    <>
      <div className="my-3 flex flex-col gap-4 border rounded-2xl border-[#ead6cb] bg-white px-4 py-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="relative w-full lg:max-w-sm">
          <SearchInput
            name="name"
            value={search}
            placeholder="Search by outfit name, customer name, mobile, category"
            onChange={handleSearch}
          />
        </div>
        <div className="flex gap-2">
          <SortSelect
            value={sortBy}
            onChange={handleSortBy}
            options={SORT_OPTIONS}
          />
          <FormButton
            type="button"
            onClick={handleRental}
            title="Add Rental"
            className="text-white"
            icon={<Plus size={18} />}

          />
        </div>
      </div>
      <div className="overflow-hidden rounded-2xl border border-[#ead6cb] bg-white">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[1200px] border-collapse text-sm">
            <thead>
              <tr className="border-b border-[#ead6cb] text-left">
                {RENTAL_HEADER.map((item, index) => (
                  <th key={index} className="px-3 py-5 text-sm  font-bold text-[#97002f]">
                    {item}
                  </th>
                ))}
              </tr>
            </thead>

            <tbody>
              {loading ? (
                <TableSkeleton headerLength={RENTAL_HEADER} limit={limit} />
              ) : (
                Array.isArray(rentals) && rentals.length > 0 ? (
                  rentals.map((item) => (
                    <tr key={item.id} className="border-b border-slate-100 text-slate-900 transition hover:bg-[#fffaf7]">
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
                          {canAccessAction(role, "rental", "delete") && (
                            <ActionButton
                              variant="delete"
                              tooltip="Delete Rental"
                              icon={<Trash2 size={16} />}
                              action={() => handleDelete(item)}
                            />
                          )}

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
                )
              )}
            </tbody>
          </table>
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
    </>
  );
};