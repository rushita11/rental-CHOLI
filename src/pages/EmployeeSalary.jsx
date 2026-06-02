import { EmployeeSalaryTable } from '@/component'
import React from 'react'

export const EmployeeSalary = () => {
  
  const salaryData = [
    {
      id: 1,
      employeeName: "Ravi Patel",
      month: "May 2026",
      salary: 20000,
      paidAmount: 15000,
      paymentMode: "cash",
      status: "partial",
    },
    {
      id: 2,
      employeeName: "Meena Shah",
      month: "May 2026",
      salary: 18000,
      paidAmount: 18000,
      paymentMode: "upi",
      status: "paid",
    },
  ];
  return (
   <EmployeeSalaryTable salaryData={salaryData}/>
  )
}
