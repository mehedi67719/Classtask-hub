import { createBrowserRouter } from "react-router";
import Root from "./Root";
import Home from "../Pages/Home";
import Tasks from "../Pages/Tasks";
import Mysubmission from "../Pages/Student/Mysubmission";
import login from "../Pages/login";
import Register from "../Pages/Register";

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
        },
        {
            path:'/register',
            Component:Register
        }
    ]
  },
]);