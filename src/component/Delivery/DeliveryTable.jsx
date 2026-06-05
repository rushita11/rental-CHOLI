import React from "react";
import { Search, Truck } from "lucide-react";
import { DELIVERY_HEADER, SORT_OPTIONS } from "@/component/constant";
import { NoDataFound, Pagination, SearchInput, SortSelect } from "@/component/common";

export const DeliveryTable = ({
  handlePaymentModal,
  deliveryData,
  pendingAmount,
  search,
  handleSearch,
  handleSortBy,
  sortBy,
  handlePrivious,
  handleNext,
  currentPage,
  total,
  pages,
  setCurrentPage,
  startIndex,
  lastIndex
}) => {
  return (
    <div className="mt-3 overflow-hidden rounded-2xl border border-[#ead6cb] bg-white">
      <div className="flex flex-col gap-4 border-b border-[#ead6cb] bg-white px-4 py-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="relative w-full lg:max-w-sm">
          <SearchInput
            name="name"
            value={search}
            placeholder="Search outfit by name, category,color"
            onChange={handleSearch}
          />
        </div>
        <SortSelect
          value={sortBy}
          onChange={handleSortBy}
          options={SORT_OPTIONS}
        />

        {/* <div className="flex flex-col gap-3 sm:flex-row">
          <select value={sortBy} onChange={handleSortBy} className="h-10 rounded-lg border border-slate-300 px-3 text-sm text-slate-600 outline-none focus:border-blue-500"
          >
            <option value="">Sort By</option>
            {SORT_OPTIONS.map((item) => (
              <option key={item.value} value={item.value}>
                {item.label}
              </option>
            ))}
          </select>
        </div> */}
      </div>
      <div className="w-full overflow-x-auto custom-scrollbar">
        <table className="w-full min-w-[1300px] border-collapse text-sm">
          <thead>
            <tr className="border-b border-[#ead6cb] text-left">
              {DELIVERY_HEADER.map((header) => (
                <th
                  key={header}
                  className="px-3 py-5 text-sm font-bold text-[#97002f]"
                >
                  {header}
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            {Array.isArray(deliveryData) && deliveryData.length > 0 ? (
              deliveryData.map((item) => (
                <tr
                  key={item?.id}
                  className="border-b border-slate-100 text-slate-900 transition hover:bg-[#fffaf7]"
                >
                  <td className="px-4 py-4">
                    <div>
                      <p className="font-semibold text-slate-900">
                        {item.outfitName}
                      </p>

                      <p className="text-xs text-slate-500">
                        {item.outfitCode}
                      </p>
                    </div>
                  </td>
                  <td className="px-3 py-4 font-semibold">
                    {item?.customerName}
                  </td>
                  <td className="px-3 py-4">{item?.mobile}</td>
                  <td className="px-3 py-4">
                    <div className="text-sm font-medium text-slate-900">
                      Date: {item.givenDate}
                    </div>
                    <div className="text-xs text-slate-500">
                      Time: {item.givenTime}
                    </div>
                  </td>

                  <td className="px-3 py-4">
                    <div className="font-medium">Date: {item.returnDate}</div>
                    <div className="text-xs text-slate-500">
                      Time: {item.returnTime}
                    </div>
                  </td>

                  <td className="px-3 py-4 font-semibold text-[#97002f]">
                    ₹{item?.rentPrice}
                  </td>

                  <td className="px-3 py-4 font-semibold text-slate-700">
                    ₹{item?.deposit}
                  </td>

                  <td className="px-3 py-4 font-semibold text-green-700">
                    ₹{item?.paidAmount}
                  </td>

                  <td className="px-3 py-4 font-semibold text-red-600">
                    ₹{item?.discountValue}
                  </td>

                  <td className="px-3 py-4 font-semibold text-orange-600">
                    ₹
                    {pendingAmount(
                      item?.paidAmount,
                      item?.discountValue,
                      item?.rentPrice
                    )}
                  </td>

                  <td className="px-3 py-4">
                    <span className="rounded-full bg-yellow-100 px-3 py-1 text-xs font-semibold capitalize text-yellow-700">
                      {item?.deliveryStatus}
                    </span>
                  </td>

                  <td className="px-3 py-4">
                    <button
                      onClick={() => handlePaymentModal(item)}
                      className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-[#ead6cb] bg-[#fff4ec] px-3 py-2 text-sm font-semibold text-[#97002f] transition hover:bg-[#97002f] hover:text-white"
                    >
                      <Truck size={16} />
                      Deliver
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={DELIVERY_HEADER.length} className="py-10">
                  <NoDataFound
                    title="No Deliveries Found"
                    description="No outfits are pending for delivery."
                  />
                </td>
              </tr>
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
  );
};