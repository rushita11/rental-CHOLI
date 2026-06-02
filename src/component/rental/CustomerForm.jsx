import { FormButton, FormInput } from "@/component/common";
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogDescription,
} from "@/components/ui";

export const CustomerForm = ({
    open,
    setOpen,
    customerValue,
    customerSubmit,
    customerHandleChange,
    customerError,
    customerTouched,
    customerHandleBlur,
    editId
}) => {
    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogContent className="sm:max-w-3xl  rounded-2xl">
                <DialogHeader>
                    <DialogTitle>Create Customer</DialogTitle>
                    <DialogDescription>
                        Add customer details for future rentals.
                    </DialogDescription>
                </DialogHeader>

                <form onSubmit={customerSubmit} className="mt-4">
                    <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                        <FormInput
                            label={<> Customer Name <span className="text-red-500">*</span></>
                            }
                            name="customerName"
                            value={customerValue.customerName}
                            onChange={customerHandleChange}
                            onBlur={customerHandleBlur}
                            placeholder="Enter customer name"
                            error={customerError.customerName}
                            touched={customerTouched.customerName}
                        />
                        <FormInput
                            label="mobile Mobile"
                            name="mobile"
                            value={customerValue.mobile}
                            onChange={customerHandleChange}
                            onBlur={customerHandleBlur}
                            placeholder="Enter mobile number"
                            error={customerError.mobile}
                            touched={customerTouched.mobile}
                        />

                        <FormInput
                            label="Alternate Mobile"
                            name="alternateMobile"
                            value={customerValue.alternateMobile}
                            onChange={customerHandleChange}
                            onBlur={customerHandleBlur}
                            placeholder="Enter alternate mobile"
                            error={customerError.alternateMobile}
                            touched={customerTouched.alternateMobile}
                        />
                        <FormInput
                            label="Email"
                            name="email"
                            type="email"
                            value={customerValue.email}
                            onChange={customerHandleChange}
                            onBlur={customerHandleBlur}
                            placeholder="Enter email"
                            error={customerError.email}
                            touched={customerTouched.email}
                        />

                        <div className="md:col-span-2">
                            <label className="mb-2 block text-sm font-semibold">
                                Address <span className="text-red-500">*</span>
                            </label>
                            <textarea
                                name="address"
                                value={customerValue.address}
                                onChange={customerHandleChange}
                                onBlur={customerHandleBlur}
                                placeholder="Enter full address"
                                rows={3}
                                className="w-full rounded-lg border border-slate-300 px-3 py-2 outline-none focus:border-blue-500"
                            />
                            {customerTouched.address && customerError.address && (
                                <p className="mt-1 text-sm text-red-500">{customerError.address}</p>
                            )}
                        </div>

                        <FormInput
                            label="City"
                            name="city"
                            value={customerValue.city}
                            onChange={customerHandleChange}
                            onBlur={customerHandleBlur}
                            placeholder="Enter city"
                            error={customerError.city}
                            touched={customerTouched.city}
                        />
                        <FormInput
                            label="Notes"
                            name="notes"
                            value={customerValue.notes}
                            onChange={customerHandleChange}
                            onBlur={customerHandleBlur}
                            placeholder="Any notes"
                            error={customerError.city}
                            touched={customerTouched.city}
                        />
                    </div>

                    <FormButton
                        type="submit"
                        title={editId ? "Update" : "Create"}
                        className="text-white hover:bg-blue-600 mt-6 h-10 w-32 rounded-lg bg-[#2d94d8]"
                    />
                </form>
            </DialogContent>
        </Dialog>
    );
};