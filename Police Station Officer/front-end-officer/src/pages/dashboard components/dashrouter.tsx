
import { Outlet } from "react-router-dom"
import Sidebar from "./nav"
import Navbar from "./sidebar"



const Dashrouter = () => {
    return(
       <div className='flex w-full h-screen'>
        <div >
            <Sidebar />
        </div>
        <div className='w-full'> 
            <Navbar />
            <Outlet />
        </div>
       </div>
    )
}
export default Dashrouter