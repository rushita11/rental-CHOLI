import React from "react";
import { Eye, Printer, Download } from "lucide-react";
import { RENTAL_HEADER } from "@/component/constant";
import { ActionButton, NoDataFound } from "@/component/common";

export const RentalHistoryTable = ({
  historyData,
  handleViewDetails,
  handlePrintInvoice,
  handleDownloadInvoice,
}) => {
    
  return (
    <div className="rounded-xl border border-slate-200 bg-white">
      <div className="border-b border-slate-200 px-3 py-4">
        <h2 className="text-lg font-bold text-slate-900">Rental History</h2>
      </div>

      <div className="overflow-x-auto custom-scrollbar">
        <table className="w-full min-w-[1300px] border-collapse text-sm">
          <thead>
            <tr className="border-b border-slate-200 text-left">
              {RENTAL_HEADER.map((item) => (
                <th key={item} className="px-3 py-5 font-semibold text-black">
                  {item}
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            {Array.isArray(historyData) && historyData.length > 0 ? (
              historyData.map((item) => (
                <tr key={item?.id} className="border-b border-slate-100">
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
                    <div>📅 {item?.givenDate}</div>
                    <div className="text-xs text-slate-500">🕒 {item?.givenTime}</div>
                  </td>

                  <td className="px-3 py-4">
                    <div>📅 {item?.returnDate}</div>
                    <div className="text-xs text-slate-500">🕒 {item?.returnTime}</div>
                  </td>

                  <td className="px-3 py-4">
                    <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700 capitalize">
                      {item?.returnStatus}
                    </span>
                  </td>

                  <td className="px-3 py-4">
                    <div className="flex items-center gap-2">
                      <ActionButton
                        icon={<Eye size={16} />}
                        tooltip="View Details"
                        variant="view"
                        action={() => handleViewDetails(item)}
                      />

                      <ActionButton
                        icon={<Printer size={16} />}
                        tooltip="Print Invoice"
                        variant="print"
                        action={() => handlePrintInvoice(item)}
                      />

                      <ActionButton
                        icon={<Download size={16} />}
                        tooltip="Download Invoice"
                        variant="download"
                        action={() => handleDownloadInvoice(item)}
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
    </div>
  );
};