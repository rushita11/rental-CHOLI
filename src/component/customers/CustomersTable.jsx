import {
    ActionButton,
    FormButton,
    NoDataFound,
    Pagination,
    SearchInput,
    SortSelect,
} from "@/component/common";
import { CUSTOMER_HEADER, CUSTOMER_STATUS_OPTIONS } from "@/component/constant";
import { Eye, Pencil, Plus, Trash2 } from "lucide-react";
import React from "react";



export const CustomersTable = ({
    handleCustomerDetail,
    customersData,
    getCustomerStatus,
    handleCustomerEdit,
    setCustomerPopup,
    handleCustomerDelete,

    // filter props
    search,
    handleSearch,
    sortBy,
    handleSort,

    // pagination props
    handlePrivious,
    handleNext,
    currentPage,
    total,
    pages,
    setCurrentPage,
    startIndex,
    lastIndex,
}) => {
    return (
        <>
            <div className="flex justify-end my-3">
                <FormButton
                    type="button"
                    title="Create Customer"
                    icon={<Plus size={17} />}
                    className="text-white"

                />
                {/* <button
                    onClick={() => setCustomerPopup(true)}
                    className="flex h-10 my-3 items-center justify-center gap-2 rounded-lg bg-[#8b0029] px-4 text-sm font-semibold text-white transition hover:bg-[#97002f]"
                >

                    Create Customer
                </button> */}
            </div>
            <div className="flex min-h-[calc(100vh-150px)] flex-col rounded-xl border border-[#ead6cb] bg-white">
                <div className="flex-1">
                    <div className="flex flex-col gap-3 p-4 md:flex-row md:items-center md:justify-between">
                        <SearchInput
                            name="search"
                            value={search}
                            placeholder="Search customer by name, mobile, city"
                            onChange={handleSearch}
                        />

                        {/* <div className="flex flex-col gap-3 sm:flex-row">
                            <SortSelect
                                value={sortBy}
                                onChange={handleSort}
                                options={CUSTOMER_STATUS_OPTIONS}
                            />
                        </div> */}
                    </div>

                    <div className="border-t border-[#ead6cb]">
                        <div className="overflow-x-auto custom-scrollbar">
                            <table className="w-full min-w-[1200px] border-collapse text-sm">
                                <thead>
                                    <tr className="border-b border-slate-200 text-left">
                                        {CUSTOMER_HEADER.map((item) => (
                                            <th
                                                key={item}
                                                className="px-3 py-5 text-sm font-bold uppercase tracking-wide text-[#8b0029]"
                                            >
                                                {item}
                                            </th>
                                        ))}
                                    </tr>
                                </thead>

                                <tbody>
                                    {Array.isArray(customersData) && customersData.length > 0 ? (
                                        customersData.map((item) => {
                                            const status = getCustomerStatus(item);

                                            return (
                                                <tr
                                                    key={item.id}
                                                    className="border-b border-slate-100 text-slate-900 transition hover:bg-[#fff8f4]"
                                                >
                                                    <td className="px-4 py-4">
                                                        <div>
                                                            <p className="font-semibold text-slate-900">
                                                                {item.customerName}
                                                            </p>

                                                            <p className="text-xs text-slate-500">
                                                                {item.customerId || "-"}
                                                            </p>
                                                        </div>
                                                    </td>

                                                    <td className="px-3 py-4 text-slate-700">
                                                        {item.mobile}
                                                    </td>

                                                    <td className="px-3 py-4 text-slate-700">
                                                        {item.alternateMobile || "-"}
                                                    </td>

                                                    <td className="px-3 py-4 text-slate-700">
                                                        {item.email || "-"}
                                                    </td>

                                                    <td className="px-3 py-4 text-slate-700 capitalize-first">
                                                        {item.city || "-"}
                                                    </td>

                                                    <td className="max-w-[240px] px-3 py-4 text-slate-700">
                                                        <p className="line-clamp-2">{item.address || "-"}</p>
                                                    </td>

                                                    <td className="px-3 py-4">
                                                        <span
                                                            className={`rounded-full px-3 py-1 text-xs font-semibold capitalize ${status === "InActive"
                                                                ? "bg-red-50 text-red-600"
                                                                : "bg-green-50 text-green-700"
                                                                }`}
                                                        >
                                                            {status}
                                                        </span>
                                                    </td>

                                                    <td className="px-3 py-4">
                                                        <div className="flex items-center gap-3">
                                                            <ActionButton
                                                                icon={<Eye size={16} />}
                                                                tooltip="View Customer"
                                                                action={() => handleCustomerDetail(item)}
                                                                variant="view"
                                                            />

                                                            <ActionButton
                                                                icon={<Pencil size={16} />}
                                                                tooltip="Edit Customer"
                                                                action={() => handleCustomerEdit(item)}
                                                                variant="edit"
                                                            />

                                                            <ActionButton
                                                                icon={<Trash2 size={16} />}
                                                                tooltip="Delete Customer"
                                                                action={() => handleCustomerDelete(item)}
                                                                variant="delete"
                                                            />
                                                        </div>
                                                    </td>
                                                </tr>
                                            );
                                        })
                                    ) : (
                                        <tr>
                                            <td colSpan={CUSTOMER_HEADER.length} className="py-10">
                                                <NoDataFound
                                                    title="No Customers Found"
                                                    description="No customer records are available at the moment."
                                                />
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>

                {pages ? (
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
                ) : null}
            </div>
        </>
    );
};