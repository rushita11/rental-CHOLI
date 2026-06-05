import { auth, db } from '@/firebase/firebaseConfig';
// import { getLoggedInUser } from '@/helper/authHelper'
import { onAuthStateChanged } from 'firebase/auth';
import { doc, getDoc } from 'firebase/firestore';
import React, { useEffect, useState } from 'react'
import { Navigate, Outlet } from 'react-router';

export const PrivateRoutes = () => {
    const [firebaseUser, setFirebaseUser] = useState(null);
    const [checking, setChecking] = useState(true)
    const checkAuthChange = () => {
        const unSubscribe = onAuthStateChanged(auth, async (user) => {
            // console.log(user.uid, "sisss");
            setChecking(false);
            setFirebaseUser(user)
        });
        return () => unSubscribe()
    }
    useEffect(() => {
        checkAuthChange();
    }, []);
    // const loginUser = getLoggedInUser();
    if (checking) return null
    if (!firebaseUser) return <Navigate to='/register' />
    return (
        <Outlet />
    )
}
