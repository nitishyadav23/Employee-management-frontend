import { useEffect, useState } from 'react'
import { AuthContext } from './AuthContext'

const AuthProvider = ({ children }) => {
    const [userData, setUserData] = useState(null)

    useEffect(() => {
        const adminUser = localStorage.getItem('adminUser')
        const employeeUser = localStorage.getItem('employeeUser')

        if (adminUser) {
            setUserData(JSON.parse(adminUser))
        } else if (employeeUser) {
            setUserData(JSON.parse(employeeUser))
        }
    }, [])

    return (
        <AuthContext.Provider value={{ userData, setUserData }}>
            {children}
        </AuthContext.Provider>
    )
}

export default AuthProvider
