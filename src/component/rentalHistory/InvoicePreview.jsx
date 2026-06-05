import React from "react";
import { X, Download, Printer } from "lucide-react";
import { Dialog, DialogContent, DialogTitle, DialogTrigger } from "@/components/ui";
import { FormButton } from "@/component/common";
import { PDFDownloadLink } from "@react-pdf/renderer";
import { InvoicePdf } from "@/component/rentalHistory/InvoicePdf";

export const InvoicePreview = ({ open, setOpen, invoiceData, handleDownloadPDf, handlePrint }) => {

  const total = Number(invoiceData.rentPrice) + Number(invoiceData.deposit);
  // const totalPaidAmount = Number(invoiceData.rentPrice) + Number(invoiceData.deposit) - Number(invoiceData.discountValue)


  const rentPrice = Number(invoiceData?.rentPrice || 0);
  const deposit = Number(invoiceData?.deposit || 0);
  const discount = Number(invoiceData?.discountValue || 0);
  const advanceAmount = Number(invoiceData?.advanceAmount || 0);
  const deliveryAmount = Number(invoiceData?.deliveryAmount || 0);

  const totalBillAmount = rentPrice + deposit - discount;

  const totalPaidAmount = advanceAmount + deliveryAmount;

  // const balanceAmount = totalBillAmount - totalPaidAmount;
  return (

    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="p-1 invoice-print rounded-2xl border border-[#ead6cb] bg-white sm:max-w-5xl" showCloseButton={false}
      >
        {/* <DialogTitle></DialogTitle> */}
        <div className="custom-scrollbar max-h-[95vh] overflow-y-auto">
          <div className="p-2">
            <div className="overflow-hidden rounded-xl border border-[#ead6cb]">
              <div className="border-b flex justify-between border-[#ead6cb] bg-[#fff4ec] p-3 text-center">
                <img
                  src="/logo.png"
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
                    <strong>Invoice No :</strong> {invoiceData?.invoiceNo}
                  </p>
                  <p>
                    <strong>Invoice Date :</strong> {invoiceData?.deliveredAt}
                  </p>
                </div>

                <div className="space-y-3 p-4">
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
                    <strong>Outfit :</strong> {invoiceData?.outfitName}
                  </p>
                  <p>
                    <strong>Outfit Code :</strong> {invoiceData?.outfitCode}
                  </p>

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
                      {/* <th className="border-r border-[#ead6cb] px-3 py-3 text-[#97002f]">
                        Description
                      </th> */}
                      <th className="border-r border-[#ead6cb] px-3 py-3 text-[#97002f]">
                        Given Date & Time
                      </th>
                      <th className="border-r border-[#ead6cb] px-3 py-3 text-[#97002f]">
                        Return Date & Time
                      </th>
                      {/* <th className="border-r border-[#ead6cb] px-3 py-3 text-[#97002f]">
                        Qty
                      </th> */}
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

                      <td className="border-r border-[#ead6cb] px-3 py-4 text-center ">
                        <span className="font-semibold">   {invoiceData?.outfitName}</span>
                        <br />
                        <span>Code:{invoiceData?.outfitCode}</span>
                      </td>

                      <td className="border-r border-[#ead6cb] px-3 py-4 text-center">
                        {invoiceData?.givenDate}
                        <br />
                        {invoiceData?.givenTime}
                      </td>

                      <td className="border-r border-[#ead6cb] px-3 py-4 text-center">
                        {invoiceData?.returnDate}
                        <br />
                        {invoiceData?.returnTime}
                      </td>

                      <td className="border-r border-[#ead6cb] px-3 py-4 text-center">
                        ₹{invoiceData?.rentPrice}
                      </td>

                      <td className="border-r border-[#ead6cb] px-3 py-4 text-center">
                        ₹{invoiceData?.deposit}
                      </td>

                      <td className="px-3 py-4 text-center font-bold text-[#97002f]">
                        ₹{total}
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>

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
                  <SummaryRow
                    label="Rent Price"
                    value={`₹${rentPrice}`}
                  />

                  <SummaryRow
                    label="Security Deposit"
                    value={`₹${deposit}`}
                  />

                  <SummaryRow
                    label="Discount"
                    value={`- ₹${discount}`}
                    valueClass="text-red-600"
                  />

                  <SummaryRow
                    label="Total Bill Amount"
                    value={`₹${totalBillAmount}`}
                    bold
                  />

                  <SummaryRow
                    label="Advance Paid"
                    value={`₹${advanceAmount}`}
                    valueClass="text-green-700"
                  />

                  <SummaryRow
                    label="Delivery Paid"
                    value={`₹${deliveryAmount}`}
                    valueClass="text-green-700"
                  />

                  <SummaryRow
                    label="Total Customer Paid"
                    value={`₹${totalPaidAmount}`}
                    valueClass="text-green-700"
                    bold
                  />
                </div>
              </div>
            </div>
          </div>
          <div className="print:hidden flex justify-end gap-3 px-5 py-4">

            <FormButton
              onClick={handleDownloadPDf}
              type="button"
              title="Download PDF"
              icon={<Download size={16} />}
              className="bg-[#97002f] px-5 py-2 text-sm font-semibold text-white transition hover:bg-[#7a0026]"
            />

            {/* <FormButton
              type="button"
              title=" Print Invoice"
              icon={<Printer size={16} />}
              onClick={handlePrint}
              className="rounded-xl bg-[#97002f] px-5 py-2 text-sm font-semibold text-white transition hover:bg-[#7a0026]"
            /> */}
          </div>
        </div>
      </DialogContent>
    </Dialog >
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