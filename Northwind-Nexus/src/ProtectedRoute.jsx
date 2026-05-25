import { Navigate } from "react-router-dom"

export default function ProtectedRoute({children}){
    if(localStorage.token){
        return children
    }
    else{
        console.log('here')
        return <Navigate to="/login" />
    }
}