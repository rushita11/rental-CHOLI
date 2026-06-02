import React from "react";
import { Eye, Pencil, Trash2 } from "lucide-react";
import { ActionButton, SearchInput } from "@/component/common";

const EXPENSE_HEADER = [
  "Title",
  "Category",
  "Amount",
  "Date",
  "Payment Mode",
  "Notes",
  "Action",
];

const expenseData = [
  {
    id: 1,
    title: "Shop Rent",
    category: "rent",
    amount: 12000,
    date: "2026-05-30",
    paymentMode: "bank-transfer",
    notes: "Monthly shop rent",
  },
  {
    id: 2,
    title: "Outfit Cleaning",
    category: "cleaning",
    amount: 2500,
    date: "2026-05-29",
    paymentMode: "cash",
    notes: "Dry cleaning charges",
  },
];

export const ExpenseTable = () => {
  return (
    <div className="flex min-h-[calc(100vh-132px)] flex-col rounded-xl border border-slate-200 bg-white p-4">
      <div className="mb-4 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <SearchInput
          name="search"
          placeholder="Search expenses..."
        />

        <button className="inline-flex h-10 cursor-pointer items-center rounded-lg bg-[#2d94d8] px-4 text-sm font-semibold text-white">
          Add Expense
        </button>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[1000px] border-collapse text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-left">
                {EXPENSE_HEADER.map((item) => (
                  <th key={item} className="px-3 py-5 font-semibold text-black">
                    {item}
                  </th>
                ))}
              </tr>
            </thead>

            <tbody>
              {expenseData.map((item) => (
                <tr key={item.id} className="border-b border-slate-100 text-slate-900">
                  <td className="px-3 py-4 font-semibold">{item.title}</td>
                  <td className="px-3 py-4 capitalize">{item.category}</td>
                  <td className="px-3 py-4 font-semibold text-red-600">₹{item.amount}</td>
                  <td className="px-3 py-4">{item.date}</td>
                  <td className="px-3 py-4 capitalize">{item.paymentMode}</td>
                  <td className="px-3 py-4">{item.notes}</td>
                  <td className="px-3 py-4">
                    <div className="flex gap-3">
                      <ActionButton icon={<Eye size={16} />} variant="view" tooltip="View Expense" />
                      <ActionButton icon={<Pencil size={16} />} variant="edit" tooltip="Edit Expense" />
                      <ActionButton icon={<Trash2 size={16} />} variant="delete" tooltip="Delete Expense" />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};