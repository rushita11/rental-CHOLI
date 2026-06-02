import React from "react";
import { X, Download, Printer } from "lucide-react";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui";

export const InvoicePreview = ({ open, setOpen, invoiceData }) => {
  // if (!open) return null;

  console.log(invoiceData, "invoiceData");
  

  return (

    <Dialog open={open} onOpenChange={setOpen}>

      <DialogContent className="max-h-[95vh] overflow-y-auto rounded-2xl border border-[#ead6cb] bg-white [#fffaf7] sm:max-w-5xl custom-scrollbar">

        {/* Invoice */}
        <div className="p-3">
          <div className="overflow-hidden rounded-xl border border-[#ead6cb]">
            {/* Company Header */}
            <div className="border-b flex justify-between border-[#ead6cb] bg-[#fff4ec] p-3 text-center">
              <img
                src="/logo.png" // your public folder logo
                alt="Shrijal Boutique"
                className="h-20 w-auto mb-3 object-contain"
              />
              <div className="text-right">
                <h1 className="text-2xl font-bold uppercase text-[#97002f]">
                  Shrijal Boutique
                </h1>

                <p className="mt-2 text-sm text-slate-700">
                  6352535575 | shrijalboutique@gmail.com
                </p>

                <p className="mt-1 text-sm text-slate-700">
                  Rajkot, Gujarat, India
                </p>
              </div>
            </div>

            {/* Invoice Title */}
            <div className="border-b border-[#ead6cb] bg-[#fffaf7] py-3 text-center">
              <h2 className="text-lg font-bold uppercase text-[#97002f]">
                Rental Invoice
              </h2>
            </div>

            {/* Invoice Info */}
            <div className="grid grid-cols-2 border-b border-[#ead6cb] text-sm">
              <div className="space-y-3 border-r border-[#ead6cb] p-4">
                <p>
                  <strong>Invoice No :</strong> INV-2026-00015
                </p>
                <p>
                  <strong>Invoice Date :</strong> 29 May 2026
                </p>
              </div>

              <div className="space-y-3 p-4">
                {/* <p>
                  <strong>Payment Status :</strong>{" "}
                  <span className="font-semibold text-green-700">
                    Paid
                  </span>
                </p> */}
                <p>
                  <strong>Payment Method :</strong> UPI
                </p>
                <p>
                  <strong>Reference No :</strong> TXN1234567890
                </p>
              </div>
            </div>

            {/* Customer Details */}
            <div className="grid grid-cols-2 border-b border-[#ead6cb] text-sm">
              <div className="space-y-3 border-r border-[#ead6cb] p-4">
                <h3 className="font-bold uppercase text-[#97002f]">
                  Billed To
                </h3>
                <p>
                  <strong>Name :</strong> Rushita
                </p>
                <p>
                  <strong>Mobile :</strong> 6352535575
                </p>
                <p>
                  <strong>Address :</strong> Rajkot, Gujarat, India
                </p>
              </div>

              <div className="space-y-3 p-4">
                <h3 className="font-bold uppercase text-[#97002f]">
                  Rental Details
                </h3>
                <p>
                  <strong>Outfit :</strong> Red Bridal Choli
                </p>
                <p>
                  <strong>Outfit Code :</strong> CHOLI-1025
                </p>
                {/* <p>
                  <strong>Status :</strong>{" "}
                  <span className="font-semibold text-green-700">
                    Completed
                  </span>
                </p> */}
              </div>
            </div>

            {/* Item Table */}
            <div className="overflow-x-auto">
              <table className="w-full min-w-[900px] border-collapse text-sm">
                <thead>
                  <tr className="border-b border-[#ead6cb] bg-[#fff4ec]">
                    <th className="border-r border-[#ead6cb] px-3 py-3 text-[#97002f]">
                      SR
                    </th>
                    <th className="border-r border-[#ead6cb] px-3 py-3 text-[#97002f]">
                      Outfit
                    </th>
                    <th className="border-r border-[#ead6cb] px-3 py-3 text-[#97002f]">
                      Description
                    </th>
                    <th className="border-r border-[#ead6cb] px-3 py-3 text-[#97002f]">
                      Given Date & Time
                    </th>
                    <th className="border-r border-[#ead6cb] px-3 py-3 text-[#97002f]">
                      Return Date & Time
                    </th>
                    <th className="border-r border-[#ead6cb] px-3 py-3 text-[#97002f]">
                      Qty
                    </th>
                    <th className="border-r border-[#ead6cb] px-3 py-3 text-[#97002f]">
                      Rent
                    </th>
                    <th className="border-r border-[#ead6cb] px-3 py-3 text-[#97002f]">
                      Deposit
                    </th>
                    <th className="px-3 py-3 text-[#97002f]">
                      Total
                    </th>
                  </tr>
                </thead>

                <tbody>
                  <tr>
                    <td className="border-r border-[#ead6cb] px-3 py-4 text-center">
                      1
                    </td>

                    <td className="border-r border-[#ead6cb] px-3 py-4 text-center font-semibold">
                      Red Bridal Choli
                    </td>

                    <td className="border-r border-[#ead6cb] px-3 py-4">
                      <p>Code: CHOLI-1025</p>
                      <p>Size: M</p>
                      <p>Color: Red</p>
                    </td>

                    <td className="border-r border-[#ead6cb] px-3 py-4 text-center">
                      29/05/2026
                      <br />
                      03:34 PM
                    </td>

                    <td className="border-r border-[#ead6cb] px-3 py-4 text-center">
                      30/05/2026
                      <br />
                      03:34 PM
                    </td>

                    <td className="border-r border-[#ead6cb] px-3 py-4 text-center">
                      1
                    </td>

                    <td className="border-r border-[#ead6cb] px-3 py-4 text-center">
                      ₹6,000
                    </td>

                    <td className="border-r border-[#ead6cb] px-3 py-4 text-center">
                      ₹6,000
                    </td>

                    <td className="px-3 py-4 text-center font-bold text-[#97002f]">
                      ₹11,500
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            {/* Bottom Summary */}
            <div className="grid grid-cols-2 border-t border-[#ead6cb] text-sm">
              <div className="p-4">
                <p className="font-bold text-[#97002f]">Notes:</p>
                <p className="mt-3 text-slate-700">
                  Thank you for choosing Shrijal Boutique.
                </p>
                <p className="mt-2 text-xs text-slate-500">
                  Security deposit will be refunded after the outfit is returned
                  in good condition.
                </p>
              </div>

              <div className="border-l border-[#ead6cb]">
                <SummaryRow label="Total Rent Price" value="₹6,000" />
                <SummaryRow label="Total Deposit" value="₹6,000" />
                <SummaryRow label="Discount" value="- ₹500" valueClass="text-red-600" />
                <SummaryRow
                  label="Total Paid Amount"
                  value="₹11,500"
                  valueClass="text-green-700"
                  bold
                />
                <SummaryRow
                  label="Balance Amount"
                  value="₹500"
                  valueClass="text-red-600"
                  bold
                />
              </div>
            </div>
          </div>
        </div>
        <div className="flex justify-end gap-3 border-t border-[#ead6cb] bg-white px-5 py-4">
          <button
            onClick={() => setOpen(false)}
            className="cursor-pointer rounded-xl border border-[#ead6cb] px-5 py-2 text-sm font-semibold text-slate-700 transition hover:bg-[#fff4ec] hover:text-[#97002f]"
          >
            Close
          </button>

          <button className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-[#ead6cb] bg-[#fff4ec] px-5 py-2 text-sm font-semibold text-[#97002f] transition hover:bg-[#f7e3da]">
            <Download size={16} />
            Download PDF
          </button>

          <button className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[#97002f] px-5 py-2 text-sm font-semibold text-white transition hover:bg-[#7a0026]">
            <Printer size={16} />
            Print Invoice
          </button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

const SummaryRow = ({ label, value, valueClass = "", bold = false }) => {
  return (
    <div className="grid grid-cols-2 border-b border-[#ead6cb] last:border-b-0">
      <div
        className={`border-r border-[#ead6cb] px-4 py-3 ${bold ? "font-bold text-[#97002f]" : "font-medium text-slate-700"
          }`}
      >
        {label}
      </div>

      <div
        className={`px-4 py-3 text-right ${bold ? "font-bold" : "font-medium"
          } ${valueClass}`}
      >
        {value}
      </div>
    </div>
  );
};


// Payment Mode : Bank Transfer
// UTR No       : HDFC987654321

// Payment Mode : UPI
// UPI Ref No   : 412345678901

// Payment Mode : Card
// Transaction Id : TXN123456

// {paymentMode !== "cash" && (
//   <p>
//     <strong>
//       {paymentMode === "upi"
//         ? "UPI Ref No"
//         : paymentMode === "bank-transfer"
//         ? "UTR No"
//         : "Transaction Id"}
//       :
//     </strong>{" "}
//     {referenceId}
//   </p>
// )}



// invoice number 
// INV-2026-00001
// INV-2026-00002
// INV-2026-00003

// or

// SB-2026-00001
// SB-2026-00002