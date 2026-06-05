import { ActionButton, FormButton, Pagination, SearchInput, SortSelect, TableSkeleton } from "@/component/common";
import { CATEGORY_OPTIONS, OUTFITHEADER } from "@/component/constant";
import { getOutfitStatusColor } from "@/helper";
import { Pencil, Plus, Trash2 } from "lucide-react";
import React from "react";

export const OutfitTable = ({
    outfits,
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
    lastIndex,
    limit,
    handleOutfit
}) => {
    return (
        <>
            <div className="my-3 flex flex-col gap-4 border rounded-xl border-[#ead6cb] bg-white px-4 py-4 lg:flex-row lg:items-center lg:justify-between">
                <div className="relative w-full lg:max-w-sm">
                    <SearchInput
                        name="name"
                        value={search}
                        placeholder="Search outfit by name, category,color"
                        onChange={handleSearch}
                    />
                </div>
                <div className="flex gap-2">
                    <SortSelect
                        value={selectedCategory}
                        onChange={handleCategoryFilter}
                        options={CATEGORY_OPTIONS}
                    />
                    <FormButton
                        type="button"
                        onClick={handleOutfit}
                        title="Add Outfit"
                        className="text-white"
                        icon={<Plus size={18} />}
                    />
                </div>
            </div>
            <div className="rounded-xl border border-[#ead6cb] bg-white">
                <div className="overflow-x-auto  custom-scrollbar">
                    <table className="w-full min-w-[1000px] border-collapse text-sm">
                        <thead>
                            <tr className="border-b border-slate-200 text-left">
                                {OUTFITHEADER.map((head, index) => (
                                    <th className="px-3 py-5 text-sm font-bold tracking-wide text-[#8b0029]" key={index}>
                                        {head}
                                    </th>
                                ))}
                            </tr>
                        </thead>

                        <tbody>
                            {loading ? (
                                <TableSkeleton headerLength={OUTFITHEADER} limit={limit} />
                            ) : (
                                Array.isArray(outfits) && outfits.length > 0 ? (
                                    outfits.map((item) => {
                                        console.log(item, "item");

                                        const status = getOutfitStatusColor(item.status);
                                        console.log(status, "status");

                                        return (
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
                                                <td className="px-4 py-4 ">
                                                    <span
                                                        className={`rounded-full px-3 py-1 text-xs font-semibold ${status.class}
                                                            )}`}
                                                    >
                                                        {status.label}
                                                    </span>
                                                    {/* {item.status || "-"} */}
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
                                        )
                                    })
                                ) : (
                                    <tr>
                                        <td colSpan={OUTFITHEADER.length} className="h-[150px] text-lg color-muted text-center">Data not found</td>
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