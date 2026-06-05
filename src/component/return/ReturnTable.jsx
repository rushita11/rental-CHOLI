import React from "react";
import { Printer, RotateCcw } from "lucide-react";
import { RENTAL_HEADER, SORT_OPTIONS } from "@/component/constant";
import { ActionButton, FormButton, NoDataFound, Pagination, SearchInput, SortSelect } from "@/component/common";

export const ReturnTable = ({
  handleReturnModal,
  returnData,
  handlePrintInvoice,
  sortBy,
  handleSortBy,
  search,
  handleSearch,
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
    <>
    <div className="mt-3 overflow-hidden rounded-2xl border border-[#ead6cb] bg-white">

        <div className="flex flex-col gap-4 bg-white px-4 py-4 lg:flex-row lg:items-center lg:justify-between">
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
    </div>

    <div className="mt-3 overflow-hidden rounded-2xl border border-[#ead6cb] bg-white">
    

      <div className="w-full overflow-x-auto custom-scrollbar">
        <table className="w-full min-w-[1300px] border-collapse text-sm">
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
            {Array.isArray(returnData) && returnData.length > 0 ? (
              returnData.map((item) => (
                <tr key={item?.id} className="border-b border-slate-100 text-slate-900 transition hover:bg-[#fffaf7]">
                  <td className="px-3 py-4 font-semibold">{item.customerName}</td>
                  <td className="px-3 py-4">{item?.mobile}</td>
                  <td className="px-3 py-4">{item?.outfitName}</td>
                  <td className="px-3 py-4">₹{item?.rentPrice}</td>
                  <td className="px-3 py-4">₹{item?.deposit}</td>
                  <td className="px-3 py-4 font-semibold text-green-600">₹{item?.paidAmount}</td>
                  <td className="px-3 py-4 font-semibold text-green-600">₹{item?.paymentStatus}</td>
                  <td className="px-3 py-4">
                    <div>{item?.givenDate}</div>
                    <div className="text-xs text-slate-500">{item?.givenTime}</div>
                  </td>
                  <td className="px-3 py-4">
                    <div>{item?.returnDate}</div>
                    <div className="text-xs text-slate-500">{item?.returnTime}</div>
                  </td>
                  <td className="px-3 py-4">
                    <span className="rounded-full capitalize bg-orange-100 px-3 py-1 text-xs font-semibold text-orange-700 capitalize-first">
                      {item?.returnStatus}
                    </span>
                  </td>

                  <td className="px-3 py-4">
                    <div className="flex items-center gap-2">
                      <FormButton
                        type="button"
                        title=" Return"
                        onClick={() => handleReturnModal(item)}
                        icon={<RotateCcw size={16} />}
                        className="border border-[#ead6cb] bg-[#fff4ec] !px-3 !py-2 text-[#97002f] hover:text-white"

                      />
                      <ActionButton
                        icon={<Printer size={16} />}
                        tooltip="Print Invoice"
                        variant="print"
                        action={() => handlePrintInvoice(item)}
                      />
                    </div>
                  </td>
                </tr>
              )
              )) : (
              <tr>
                <td
                  colSpan={RENTAL_HEADER.length}
                  className="py-10"
                >
                  <NoDataFound
                    title="No Returns Found"
                    description="No outfits are pending for return."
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
    </>
  );
};