import { FormInput, FormSelect } from "@/component/common";
import { FormButton } from "@/component/common/FormButton";
import { OUTFIT_STATUS_OPTIONS } from "@/component/constant";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import {X } from "lucide-react";
import React from "react";

export const OutfitForm = ({
    handleSubmit,
    handleChange,
    values,
    errors,
    setOpen,
    open,
    editId,
    handleImageUpload,
    handleRemoveImage,
    handleBlur,
    touched,
    generateOutfitCode
}) => {
    return (
        <Dialog open={open} onOpenChange={setOpen}>

            <DialogContent className="max-h-[95vh] overflow-y-auto rounded-2xl border border-[#ead6cb] bg-white [#fffaf7] sm:max-w-5xl">
                <DialogTitle className="text-2xl font-bold text-[#97002f]">
                    {editId ? "Update Outfit" : "Add Outfit"}
                </DialogTitle>
                <div className="">
                    <form onSubmit={handleSubmit}>
                        <div className="grid grid-cols-1 gap-x-5 gap-y-3 md:grid-cols-2">
                            <div className="flex gap-2">
                                <FormInput
                                    readOnly
                                    label="Outfit Code"
                                    name="outfitCode"
                                    value={values.outfitCode}
                                    width="w-30"
                                />
                                <FormInput
                                    label="Outfit Name"
                                    name="outfitName"
                                    value={values.outfitName}
                                    onChange={handleChange}
                                    onBlur={handleBlur}
                                    placeholder="Enter outfit name"
                                    error={errors.outfitName}
                                    touched={touched.outfitName}
                                    width="w-full"
                                />
                            </div>
                            <FormSelect
                                label="Category"
                                name="category"
                                value={values.category}
                                onChange={(e) => {
                                    handleChange(e)
                                    if (!editId) generateOutfitCode(e.target.value)
                                }}
                                onBlur={handleBlur}
                                error={errors.category}
                                touched={touched.category}
                                options={[
                                    { label: "Choli", value: "choli" },
                                    { label: "Lehenga", value: "lehenga" },
                                    { label: "Gown", value: "gown" },
                                    { label: "Saree", value: "saree" },
                                ]}
                            />
                            {/* Color */}
                            <FormInput
                                label="Color"
                                name="color"
                                value={values.color}
                                onChange={handleChange}
                                onBlur={handleBlur}
                                placeholder="Enter color"
                                error={errors.color}
                                touched={touched.color}
                            />
                            {/* Rent Price */}
                            <FormInput
                                label="Rent Price"
                                name="rentPrice"
                                value={values.rentPrice}
                                onChange={handleChange}
                                onBlur={handleBlur}
                                placeholder="Enter rent price"
                                error={errors.rentPrice}
                                touched={touched.rentPrice}
                            />
                            <FormInput
                                label="Security Deposit"
                                name="deposit"
                                value={values.deposit}
                                onChange={handleChange}
                                onBlur={handleBlur}
                                placeholder="Enter deposit"
                                error={errors.deposit}
                                touched={touched.deposit}
                            />
                            <FormSelect
                                label="Status"
                                name="status"
                                value={values.status}
                                onChange={(e) => { handleChange(e) }}
                                onBlur={handleBlur}
                                error={errors.status}
                                touched={touched.status}
                                options={OUTFIT_STATUS_OPTIONS}
                            />

                            <div className="md:col-span-2">
                                <label className="mb-2 block text-sm font-semibold text-black">
                                    Outfit Image
                                </label>

                                <div className="w-fit relative gap-4 rounded-lg border border-dashed sborder-[#ead6cb] sm:flex-row sm:items-center">
                                    <div className="h-34 w-34 flex items-center justify-center text-center overflow-hidden rounded-lg border border-slate-200 bg-slate-100">
                                        {values.image ?
                                            <>
                                                <img
                                                    src={
                                                        values.image
                                                    }
                                                    alt="Outfit Preview"
                                                    className="h-full w-full object-cover"
                                                />
                                                <button className="z-[999] cursor-pointer absolute right-[-5px] top-[-5px] text-white  bg-black rounded-full" onClick={handleRemoveImage}><X size={20} className="" /></button>

                                            </> : "Please Choose image"}
                                    </div>

                                    <input
                                        type="file"
                                        name="image"
                                        accept="image/*"
                                        onChange={handleImageUpload}
                                        className="block w-full absolute w-full h-full cursor-pointer top-0 left-0 opacity-0 text-sm text-slate-600
        file:mr-4 file:border-0 file:bg-[#2d94d8] file:px-4 file:py-2
        file:text-sm file:font-semibold file:text-white"
                                    />
                                    {errors.image && (
                                        <p className="mt-1 text-xs text-red-500">
                                            {errors.image}
                                        </p>
                                    )}
                                </div>
                            </div>
                        </div>
                        <FormButton
                            type="submit"
                            title={editId ? "Update" : "Create"}
                            className="text-white mt-6"

                        />
                    </form>
                </div>
            </DialogContent>
        </Dialog>
    );
};