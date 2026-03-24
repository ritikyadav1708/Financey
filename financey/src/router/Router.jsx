import { createBrowserRouter } from "react-router-dom";
import MainLayout from "../layout/MainLayout";
import Login from "../pages/Login";
import Signup from "../pages/Signup";

export const router = createBrowserRouter([
{
element:<MainLayout/>,
children:[
{
path:'/',
element:<Login/>
} ,
{
path:'/login',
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