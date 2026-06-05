import { auth } from '@/firebase/firebaseConfig';
import { getLoggedInUser } from '@/helper/authHelper';
import { onAuthStateChanged } from 'firebase/auth';
import React, { useEffect, useState } from 'react'
import { Navigate, Outlet } from 'react-router';

export const PublicRoutes = () => {
    // const loginUser = getLoggedInUser();
    const [firebaseUser, setFirebaseUser] = useState(null);
    const [checking, setChecking] = useState(true);
    const checkAuthChange = () => {
        const unSubscribe = onAuthStateChanged(auth, (user) => {
            setFirebaseUser(user)
            setChecking(false);
        });
        return () => unSubscribe()
    }
    useEffect(() => {
        checkAuthChange();
    }, [])
    if (checking) return null;
    console.log(checking, "Cc");
    
    console.log(firebaseUser, "firebaseUser");
    
    if (firebaseUser) return <Navigate to="/" />

    return (
        <Outlet />
    )
}
