import {
    Dialog, DialogContent,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog'
import { Mail, MapPin, Phone, User, Wallet } from 'lucide-react'
import React from 'react'

export const CustomerDetail = ({ open, customer, setOpen, getCustomerSummary }) => {
    const customerSummary = getCustomerSummary(customer);    

    
    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogContent className="sm:max-w-2xl rounded-2xl">
                <DialogHeader>
                    <DialogTitle className="text-xl font-bold">
                        Customer Details
                    </DialogTitle>
                </DialogHeader>

                <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-3">
                    <div className="rounded-xl border border-slate-200 p-4">
                        <User className="mb-3 text-blue-500" size={22} />
                        <p className="text-xs text-slate-500">Customer Name</p>
                        <h3 className="mt-1 font-bold">{customer.customerName}</h3>
                    </div>

                    <div className="rounded-xl border border-slate-200 p-4">
                        <Phone className="mb-3 text-green-600" size={22} />
                        <p className="text-xs text-slate-500">Mobile</p>
                        <h3 className="mt-1 font-bold">{customer.mobile}</h3>
                    </div>

                    <div className="rounded-xl border border-slate-200 p-4">
                        <Mail className="mb-3 text-purple-600" size={22} />
                        <p className="text-xs text-slate-500">Email</p>
                        <h3 className="mt-1 font-bold">{customer.email || "-"}</h3>
                    </div>
                </div>

                <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
                    <div className="rounded-xl border border-slate-200 p-4">
                        <MapPin className="mb-3 text-red-500" size={22} />
                        <p className="text-xs text-slate-500">Address</p>
                        <h3 className="mt-1 font-semibold">{customer.address}</h3>
                    </div>

                    <div className="rounded-xl border border-slate-200 p-4">
                        <Wallet className="mb-3 text-orange-500" size={22} />
                        <p className="text-xs text-slate-500">Pending Amount</p>
                        <h3 className="mt-1 font-bold text-red-500">
                            ₹{customerSummary.totalPending || 0}
                        </h3>
                    </div>
                </div>

                <div className="mt-5 rounded-xl border border-slate-200">
                    <div className="border-b border-slate-200 px-4 py-3">
                        <h3 className="font-bold">Rental Summary</h3>
                    </div>

                    <div className="grid grid-cols-3 text-center">
                        <div className="p-4">
                            <p className="text-xl font-bold">{customerSummary.totalRentals || 0}</p>
                            <p className="text-xs text-slate-500">Total Rentals</p>
                        </div>

                        <div className="border-x border-slate-200 p-4">
                            <p className="text-xl font-bold">{customerSummary.activeRentals || 0}</p>
                            <p className="text-xs text-slate-500">Active Rentals</p>
                        </div>

                        <div className="p-4">
                            <p className="text-xl font-bold">
                                {customerSummary.completedRentals || 0}
                            </p>
                            <p className="text-xs text-slate-500">Completed</p>
                        </div>
                    </div>
                </div>

                <div className="mt-5 flex justify-end">
                    <button
                        // onClick={() => onOpenChange(false)}
                        className="rounded-lg border border-slate-300 px-5 py-2 text-sm font-semibold"
                    >
                        Close
                    </button>
                </div>
            </DialogContent>
        </Dialog>
    )
}
