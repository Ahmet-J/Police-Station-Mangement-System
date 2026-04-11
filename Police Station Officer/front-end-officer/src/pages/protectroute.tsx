import { Navigate , Outlet } from "react-router-dom";

const ProtectRoute = () => {
    const user = localStorage.getItem("userCredentails");

    const token = user ? JSON.parse(user).token : null;

    if(!token){
        return <Navigate to='/' replace />
    }

  return <Outlet />
}

export default ProtectRoute