import React from "react";
import { RotateCcw } from "lucide-react";
import { RENTAL_HEADER } from "@/component/constant";
import { NoDataFound } from "@/component/common";

export const ReturnTable = ({ handleReturnModal, returnData }) => {
  return (
    <div className="rounded-xl border border-slate-200 bg-white">
      <div className="border-b border-slate-200 px-3 py-4">
        <h2 className="text-lg font-bold text-slate-900">Return Management</h2>
      </div>

      <div className="overflow-x-auto custom-scrollbar">
        <table className="w-full min-w-[1300px] border-collapse text-sm">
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
            {Array.isArray(returnData) && returnData.length > 0 ? (
              returnData.map((item) => (
                <tr key={item?.id} className="border-b border-slate-100">
                  <td className="px-3 py-4 font-semibold">{item.customerName}</td>
                  <td className="px-3 py-4">{item?.mobile}</td>
                  <td className="px-3 py-4">{item?.outfitName}</td>
                  <td className="px-3 py-4">₹{item?.rentPrice}</td>
                  <td className="px-3 py-4">₹{item?.deposit}</td>
                  <td className="px-3 py-4 font-semibold text-green-600">₹{item?.paidAmount}</td>
                  <td className="px-3 py-4 font-semibold text-green-600">₹{item?.paymentStatus}</td>
                  <td className="px-3 py-4">
                    <div>📅 {item?.givenDate}</div>
                    <div className="text-xs text-slate-500">🕒 {item?.givenTime}</div>
                  </td>

                  <td className="px-3 py-4">
                    <div>📅 {item?.returnDate}</div>
                    <div className="text-xs text-slate-500">🕒 {item?.returnTime}</div>
                  </td>


                  <td className="px-3 py-4">
                    <span className="rounded-full bg-orange-100 px-3 py-1 text-xs font-semibold text-orange-700 capitalize-first">
                      {item?.returnStatus}
                    </span>
                  </td>

                  <td className="px-3 py-4">
                    <button
                      onClick={() => handleReturnModal(item)}
                      className="inline-flex items-center gap-2 rounded-lg border border-green-200 bg-green-50 px-3 py-2 text-sm font-medium text-green-700 hover:bg-green-100">
                      <RotateCcw size={16} />
                      Return
                    </button>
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
    </div>
  );
};