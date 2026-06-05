import { getLoggedInUser } from '@/helper/authHelper';
import React from 'react'
import { Navigate, Outlet } from 'react-router';

export const PublicRoutes = () => {
    const loginUser = getLoggedInUser();
    if (loginUser) return <Navigate to="/" />

    return (
       <Outlet />
    )
}
