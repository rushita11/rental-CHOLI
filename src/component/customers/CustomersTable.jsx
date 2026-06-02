import { ActionButton, NoDataFound } from '@/component/common';
import { CUSTOMER_HEADER } from '@/component/constant';
import { Eye, Pencil, Plus, Trash2 } from 'lucide-react'
import React from 'react'

export const CustomersTable = ({
    handleCustomerDetail,
    customersData,
    getCustomerStatus,
    handleCustomerEdit,
    setCustomerPopup,
    handleCustomerDelete
}) => {
    return (
        <div className="rounded-xl border border-slate-200 bg-white">
            <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
                <div>
                    <h2 className="text-lg font-bold text-slate-900">
                        Customer Management
                    </h2>

                    <p className="mt-1 text-sm text-slate-500">
                        Manage all rental customers.
                    </p>
                </div>

                <button
                    onClick={() => setCustomerPopup(true)}
                    className="flex h-11 items-center gap-2 rounded-lg bg-[#2d94d8] px-4 text-sm font-semibold text-white transition hover:bg-blue-600"
                >
                    <Plus size={18} />
                    Create Customer
                </button>
            </div>

            {/* Table */}
            <table className="w-full min-w-[1200px] border-collapse text-sm">
                <thead>
                    <tr className="border-b border-slate-200 text-left">
                        {CUSTOMER_HEADER.map((item) => (
                            <th
                                key={item}
                                className="px-4 py-5 font-semibold"
                            >
                                {item}
                            </th>
                        ))}
                    </tr>
                </thead>

                <tbody>
                    {Array.isArray(customersData) && customersData.length > 0 ?
                        (
                            customersData.map((item) => {
                                const status = getCustomerStatus(item);
                                return (
                                    <tr
                                        key={item.id}
                                        className="border-b border-slate-100 transition hover:bg-slate-50"
                                    >
                                        <td className="px-4 py-5 font-semibold text-slate-900">
                                            {item.customerName}
                                        </td>

                                        <td className="px-4 py-5 text-slate-700">{item.mobile}</td>

                                        <td className="px-4 py-5 text-slate-700">
                                            {item.alternateMobile || "-"}
                                        </td>

                                        <td className="px-4 py-5 text-slate-700">
                                            {item.email || "-"}
                                        </td>

                                        <td className="px-4 py-5 text-slate-700">
                                            {item.city || "-"}
                                        </td>

                                        <td className="px-4 py-5 text-slate-700 max-w-[220px]">
                                            <p className="line-clamp-2">{item.address}</p>
                                        </td>

                                        <td className="px-4 py-5">
                                            <span
                                                className={`rounded-full px-3 py-1 text-xs font-semibold capitalize ${status === "InActive"
                                                    ? "bg-green-100 text-green-700"
                                                    : "bg-red-100 text-red-600"
                                                    }`}
                                            >
                                                {status}
                                            </span>
                                        </td>

                                        <td className="px-4 py-5">
                                            <div className="flex items-center gap-2">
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
                                )
                            }
                            )
                        ) : (
                            <tr>
                                <td
                                    colSpan={CUSTOMER_HEADER.length}
                                    className="py-10"
                                >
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
    )
}
