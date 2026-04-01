import { createBrowserRouter } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";
import Dashboard from "../pages/Dashboard/Dashboard";
import Login from "../pages/Auth/Login";
import Signup from "../pages/Auth/Signup";

export const router = createBrowserRouter([
{
element:<MainLayout/>,
children:[
{
path:'/',
element:<Login/>
} ,
{
path:'/signup',
element:<Signup/>
},
{
path:'/dashboard',
element:<Dashboard/>
}
]
}
])