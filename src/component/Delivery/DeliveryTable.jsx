import React from "react";
import { Search, Truck } from "lucide-react";
import { DELIVERY_HEADER } from "@/component/constant";
import { NoDataFound } from "@/component/common";

export const DeliveryTable = ({
  handlePaymentModal,
  deliveryData,
  pendingAmount,
}) => {
  return (
    <div className="mt-3 overflow-hidden rounded-2xl border border-[#ead6cb] bg-white shadow-sm">
      {/* <div className="border-b border-[#ead6cb] bg-[#fff4ec] px-6 py-4">
        <h2 className="text-lg font-bold text-[#97002f]">
          Delivery Management
        </h2>
      </div> */}

      <div className="flex flex-col gap-4 border-b border-[#ead6cb] bg-white px-4 py-4 lg:flex-row lg:items-center lg:justify-between">
        {/* Search */}
        <div className="relative w-full lg:max-w-sm">
          <Search
            size={18}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
          />

          <input
            type="text"
            name="search"
            // value={search}
            // onChange={handleSearch}
            placeholder="Search customer, mobile, outfit..."
            className="h-10 w-full rounded-xl border border-[#ead6cb] bg-white pl-10 pr-3 text-sm outline-none transition focus:border-[#97002f]"
          />
        </div>

        {/* Filters */}
        <div className="flex flex-col gap-3 sm:flex-row">
          <select
            name="deliveryStatus"
            // value={deliveryStatus}
            // onChange={handleDeliveryStatusFilter}
            className="h-10 rounded-xl border border-[#ead6cb] bg-white px-3 text-sm text-slate-600 outline-none transition focus:border-[#97002f]"
          >
            <option value="">All Delivery</option>
            <option value="pending">Pending</option>
            <option value="delivered">Delivered</option>
          </select>

          <select
            name="paymentStatus"
            // value={paymentStatus}
            // onChange={handlePaymentStatusFilter}
            className="h-10 rounded-xl border border-[#ead6cb] bg-white px-3 text-sm text-slate-600 outline-none transition focus:border-[#97002f]"
          >
            <option value="">All Payments</option>
            <option value="pending">Pending</option>
            <option value="partial">Partial</option>
            <option value="paid">Paid</option>
          </select>

          <select
            name="sortBy"
            // value={sortBy}
            // onChange={handleSortBy}
            className="h-10 rounded-xl border border-[#ead6cb] bg-white px-3 text-sm text-slate-600 outline-none transition focus:border-[#97002f]"
          >
            <option value="">Sort By</option>
            <option value="given-date-asc">Given Date: Oldest</option>
            <option value="given-date-desc">Given Date: Newest</option>
            <option value="return-date-asc">Return Date: Near First</option>
            <option value="pending-high-low">Pending: High to Low</option>
            <option value="pending-low-high">Pending: Low to High</option>
          </select>
        </div>
      </div>
      <div className="w-full overflow-x-auto custom-scrollbar">
        <table className="w-full min-w-[1300px] border-collapse text-sm">
          <thead>
            <tr className="border-b border-[#ead6cb] text-left">
              {DELIVERY_HEADER.map((header) => (
                <th
                  key={header}
                  className="px-3 py-5 text-sm uppercase font-bold text-[#97002f]"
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
    </div>
  );
};