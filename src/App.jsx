import { useState } from 'react'
import './App.css'
import { BrowserRouter, Route, Routes } from 'react-router'
import { Layout } from './layouts'
import { Customers, Dashboard, Delivery, Employee, EmployeeSalary, Expenses, Home, Outfits, Profile, RentalHistory, Return } from './pages'
import { Rental } from '@/pages/Rental';
import { SignUp } from '@/pages/auth'
import { PrivateRoutes, PublicRoutes } from '@/authRoutes'

function App() {
  // localStorage.setItem("_users", JSON.stringify({ name: "Rushita", role: "admin" }));
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<PublicRoutes />} >
          <Route path="/home" element={<Home />} />
          <Route path="/register" element={<SignUp />} />
        </Route>
        <Route element={<PrivateRoutes />}>
          <Route element={<Layout />}>
            <Route path="/" element={<Dashboard />} />
            <Route path="/outfit" element={<Outfits />} />
            <Route path="/rental" element={<Rental />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/employee" element={<Employee />} />
            <Route path="/delivery" element={<Delivery />} />
            <Route path="/return" element={<Return />} />
            <Route path="/customers" element={<Customers />} />
            <Route path="/history" element={<RentalHistory />} />
            <Route path="/employee-salary" element={<EmployeeSalary />} />
            <Route path="/expenses" element={<Expenses />} />
          </Route>
        </Route>
      </Routes>
    </BrowserRouter>

  )
}

export default App
