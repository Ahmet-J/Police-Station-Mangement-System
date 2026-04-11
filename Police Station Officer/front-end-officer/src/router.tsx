import { createBrowserRouter, Outlet } from "react-router-dom"
import Login from "./pages/login"
import Dashrouter from "./pages/dashboard components/dashrouter"
import { Home } from "lucide-react"
import ProtectRoute from "./pages/protectroute"
import DashboardLayout from "./pages/dashboard components/dashboardlayout"
import DashboardHome from "./pages/dashboard components/dashboardhome"




import Dashboard from "./pages/dashboard components/dashboardlayout"
import OfficerSettings from "./pages/dashboard components/OfficerSettings"
import Case from "./pages/dashboard frontend/Case folder copy/Case"
import Newcase from "./pages/dashboard frontend/Case folder copy/Newcase"
import Updatecase from "./pages/dashboard frontend/Case folder copy/Updatecase"
import Trashcase from "./pages/dashboard frontend/Case folder copy/Trashcase"
import Getonecase from "./pages/dashboard frontend/Case folder copy/Getonecase"
import Crime from "./pages/dashboard frontend/Crime folder copy/Crime"
import Createcrime from "./pages/dashboard frontend/Crime folder copy/createcrime"
import Updatecrime from "./pages/dashboard frontend/Crime folder copy/Updatecrime"
import Getonecrime from "./pages/dashboard frontend/Crime folder copy/Getonecrime"
import Trashcrime from "./pages/dashboard frontend/Crime folder copy/Trashcrime"
import Createreport from "./pages/dashboard frontend/Report folder copy/createreport"
import Getonereport from "./pages/dashboard frontend/Report folder copy/getonereport"
import Updatereport from "./pages/dashboard frontend/Report folder copy/updatereport"
import Trashreport from "./pages/dashboard frontend/Report folder copy/trashreport"
import Reports from "./pages/dashboard frontend/Report folder copy/Report"
import Detention from "./pages/dashboard frontend/Detentions Folder copy/Detention"
import Createdetention from "./pages/dashboard frontend/Detentions Folder copy/Createdetention"
import Updatedetention from "./pages/dashboard frontend/Detentions Folder copy/Updatedetention"
import Trashdetention from "./pages/dashboard frontend/Detentions Folder copy/Trashdetention"
import Getonedetention from "./pages/dashboard frontend/Detentions Folder copy/Getonedetention"


const Router = () => {
  return (
    <div>
        <Outlet />
    </div>
  )
}

export default Router

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Router />,
    children: [
      {
        index: true,
        element: <Login />,
      },
    ],
  },
  {
   element: <ProtectRoute />, 
    children : [
      {
    path: "/dashboard",
    element: < Dashboard />,
    children: [
      {
        index: true,
        element: <DashboardHome />,
      },
   
      {
        path: "case",
        children: [
          { index: true, element: < Case/> },
          { path: "new", element: <Newcase /> },
          { path: "update/:id", element: < Updatecase/> },
          { path: "trash", element: <Trashcase/> },
          { path: "getone/:id", element: <Getonecase/> },
        ],
      },
      {
        path : 'crime',
        children : [
          {index : true , element : < Crime/>},
          {path : 'new' , element : <Createcrime />},
          {path : 'update/:id' , element : <Updatecrime />},
          {path : 'getone/:id' , element : <Getonecrime />},
          {path : 'trash' , element : < Trashcrime/>}
          
        ]
      },
      {
        path : "detention",
        children : [
            {index : true , element : <Detention />},
             {path : 'new' , element : <Createdetention/>},
            {path : 'update/:id' , element : < Updatedetention/>},
            {path : 'getone/:id' , element : <Getonedetention />},
            {path : 'trash' , element : <Trashdetention />}
        ]
      },
      {
        path : "report",
        children : [
          {index : true , element : <Reports />},
          {path : 'new' , element : <Createreport />},
          {path : 'getone/:id' , element : < Getonereport />},
          {path :  'update/:id' , element : <Updatereport />},
          {path : 'trash' , element : <Trashreport />}
        ]
      },
      {
        path: "settings",
        element: <OfficerSettings />
      }
      

    ],
  },
    ]
  },
])