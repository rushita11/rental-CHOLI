import { ActionButton, Pagination, SearchInput } from "@/component/common";
import { OUTFITHEADER } from "@/component/constant";
import { getStatusColor } from "@/helper/statusHelper";
import { ChevronLeft, ChevronRight, Pencil, Plus, Search, Trash2 } from "lucide-react";
import React from "react";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";


export const OutfitTable = ({ outfits,
    handleEdit,
    handleDelete,
    loading,
    handleSearch,
    search,
    handleCategoryFilter,
    selectedCategory,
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
        // <div className="">
        <div className="rounded-xl flex flex-col min-h-[calc(100vh-132px)] border border-[#ead6cb] bg-white ">
            <div className="flex-1">
                <div className="flex  flex-col gap-3 md:flex-row md:items-center md:justify-between p-4">
                    <SearchInput
                        name="name"
                        value={search}
                        placeholder="Search outfit by name, category,color"
                        onChange={handleSearch}
                    />
                    <div className="flex flex-col gap-3 sm:flex-row">
                        <select name="category" value={selectedCategory} onChange={handleCategoryFilter} className="h-10 rounded-lg border border-[#ead6cb] focus:border-[#97002f] px-3 text-sm text-slate-600 outline-none">
                            <option value="">All Category</option>
                            <option value="choli">Choli</option>
                            <option value="lehenga">Lehenga</option>
                            <option value="gown">Gown</option>
                            <option value="saree">Saree</option>
                        </select>
                    </div>
                </div>
                <div className="border-t border-[#ead6cb]">
                    <div className="overflow-x-auto  custom-scrollbar">
                        <table className="w-full min-w-[1000px] border-collapse text-sm">
                            <thead>
                                <tr className="border-b border-slate-200 text-left">
                                    {OUTFITHEADER.map((head, index) => (
                                        <th className="px-3 py-5 text-sm font-bold uppercase tracking-wide text-[#8b0029]" key={index}>
                                            {head}
                                        </th>
                                    ))}
                                </tr>
                            </thead>

                            <tbody>
                                {loading ? (
                                    [...Array(5)].map((_, i) => (
                                        <tr key={i}>
                                            {[...Array(OUTFITHEADER.length)].map((_, i) => (
                                                <td className="p-2" key={i}> <Skeleton className="h-[30px]" /></td>
                                            ))}
                                        </tr>
                                    ))
                                ) : (
                                    Array.isArray(outfits) && outfits.length > 0 ? (
                                        outfits.map((item) => (
                                            <tr key={item.id}
                                                className="border-b border-slate-100 text-slate-900 transition hover:bg-[#fff8f4]" >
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
                                                <td className="px-3 py-4"><img
                                                    src={item?.image}
                                                    className="h-16 w-16 rounded-xl border border-[#ead6cb] object-cover"
                                                /></td>
                                                <td className="px-3 py-4 capitalize-first">
                                                    {item.color}</td>
                                                <td className="px-4 py-4">
                                                    <span className="rounded-full bg-[#fff0f5] px-3 py-1 text-xs font-semibold text-[#8b0029]">
                                                        {item.category}
                                                    </span>
                                                </td>
                                                <td className="px-4 py-4 ">
                                                    ₹{item.rentPrice}
                                                </td>
                                                <td className="px-4 py-4 ">
                                                    ₹{item.deposit}
                                                </td>
                                                <td className="px-3 py-4">
                                                    <div className="flex items-center gap-3">

                                                        {/* Edit Button */}
                                                        <ActionButton
                                                            tooltip="Edit Outfit"
                                                            icon={<Pencil size={16} />}
                                                            action={() => handleEdit(item)}
                                                            variant="edit"

                                                        />
                                                        <ActionButton
                                                            tooltip="Delete Outfit"
                                                            variant="delete"
                                                            icon={<Trash2 size={16} />}
                                                            action={() => handleDelete(item?.id)}
                                                        />
                                                    </div>
                                                </td>
                                            </tr>
                                        ))
                                    ) : (
                                        <tr>
                                            <td colSpan={OUTFITHEADER.length} className="h-[150px] text-lg color-muted text-center">Data not found</td>
                                        </tr>
                                    )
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
        // </div>
    );
};