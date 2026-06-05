import { getLoggedInUser } from '@/helper/authHelper'
import React from 'react'
import { Navigate, Outlet } from 'react-router';

export const PrivateRoutes = () => {
    const loginUser = getLoggedInUser();
    console.log(loginUser, "Ggg");
    if (!loginUser) return <Navigate to='/register' />
    return (
        <Outlet />
    )
}
