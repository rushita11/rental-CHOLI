import React from "react";
import { Eye, Printer, Download, ReceiptText } from "lucide-react";
import { HISTORY_SORT_OPTIONS, RENTAL_HEADER } from "@/component/constant";
import { ActionButton, NoDataFound, Pagination, SearchInput, SortSelect } from "@/component/common";

export const RentalHistoryTable = ({
  historyData,
  handleViewDetails,
  // handlePrintInvoice,
  handleDownloadPDf,
  handleViewInvoice,
  handlePrivious,
  handleNext,
  currentPage,
  total,
  pages,
  setCurrentPage,
  startIndex,
  lastIndex,
  handleSortBy,
  sortBy,
  search,
  handleSearch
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
          options={HISTORY_SORT_OPTIONS}
        />
      </div>

      <div className="overflow-x-auto custom-scrollbar">
        <table className="w-full min-w-[1300px] border-collapse text-sm">
          <thead>
            <tr className="border-b border-slate-200 text-left">
              {RENTAL_HEADER.map((item) => (
                <th key={item} className="px-3 py-5 text-sm font-bold uppercase tracking-wide text-[#8b0029]">
                  {item}
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            {Array.isArray(historyData) && historyData.length > 0 ? (
              historyData.map((item) => (
                <tr key={item?.id} className="border-b border-slate-100 text-slate-900 transition hover:bg-[#fff8f4]">
                  <td className="px-3 py-4 font-semibold">{item.customerName}</td>
                  <td className="px-3 py-4">{item?.mobile}</td>
                  <td className="px-3 py-4">{item?.outfitName}</td>

                  <td className="px-3 py-4">₹{item?.rentPrice}</td>
                  <td className="px-3 py-4">₹{item?.deposit}</td>
                  <td className="px-3 py-4 font-semibold text-green-600">
                    ₹{item?.paidAmount}
                  </td>

                  <td className="px-3 py-4 font-semibold capitalize text-green-600">
                    {item?.paymentStatus}
                  </td>

                  <td className="px-3 py-4">
                    <div>{item?.givenDate}</div>
                    <div className="text-xs text-slate-500">{item?.givenTime}</div>
                  </td>

                  <td className="px-3 py-4">
                    <div>{item?.returnDate}</div>
                    <div className="text-xs text-slate-500">{item?.returnTime}</div>
                  </td>

                  <td className="px-3 py-4">
                    <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700 capitalize">
                      {item?.returnStatus}
                    </span>
                  </td>

                  <td className="px-3 py-4">
                    <div className="flex items-center gap-2">
                      {/* <ActionButton
                        icon={<Eye size={16} />}
                        tooltip="View Details"
                        variant="view"
                        action={() => handleViewDetails(item)}
                      /> */}
                      <ActionButton
                        icon={<ReceiptText size={16} />}
                        tooltip="View Invoice"
                        // variant="invoice"
                        variant="print"
                        action={() => handleViewInvoice(item)}
                      />
                      {/* <ActionButton
                        icon={<Printer size={16} />}
                        tooltip="Print Invoice"
                        variant="print"
                        action={() => handlePrintInvoice(item)}
                      /> */}

                      <ActionButton
                        icon={<Download size={16} />}
                        tooltip="Download Invoice"
                        variant="download"
                        action={() => handleDownloadPDf(item)}
                      />
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={RENTAL_HEADER.length} className="py-10">
                  <NoDataFound
                    title="No Rental History Found"
                    description="Completed rental records will appear here."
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