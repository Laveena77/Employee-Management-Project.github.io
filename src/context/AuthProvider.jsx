import React, { createContext, useEffect, useState } from 'react'
import { getLocalStorage, setLocalStorage } from '../utils/localStorage'

export const AuthContext = createContext()

const AuthProvider = ({ children }) => {

    // userData should never be null → use []
    const [userData, setUserData] = useState([])

    useEffect(() => {
        setLocalStorage()
        const { employees } = getLocalStorage()

        // Ensure there is always an array
        setUserData(employees || [])
    }, [])

    return (
        <AuthContext.Provider value={[userData, setUserData]}>
            {children}
        </AuthContext.Provider>
    )
}

export default AuthProvider
