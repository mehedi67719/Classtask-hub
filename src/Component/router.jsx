import { createBrowserRouter } from "react-router";
import Root from "./Root";
import Home from "../Pages/Home";
import Tasks from "../Pages/Tasks";
import Mysubmission from "../Pages/Mysubmission";
import login from "../Pages/login";

 export const router = createBrowserRouter([
  {
    path: "/",
    element: <Root/>,
    children:[
        {
            index:true,
            Component:Home
        },
        {
            path:'/tasks',
            Component:Tasks
        },
        {
            path:'/my-submissions',
            Component:Mysubmission
        },
        {
            path:'/login',
            Component:login
        }
    ]
  },
]);