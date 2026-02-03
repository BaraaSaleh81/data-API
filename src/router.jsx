import {createBrowserRouter} from "react-router-dom";
import Mainlayout from  "./Components/layout/Mainlayout";
import Home from "./Components/home/Home";
import Contact from "./Components/contact/Contact";
import Login from "./Components/login/Login";
import Register from "./Components/register/Register";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Mainlayout />,
    children:[
         {
        index:true,
        element:<Home />
         },
         {
            path:"contact",
            element:<Contact />
         },
         {
            path:"login",
            element:<Login />
         },
         {
            path: "register",
            element: <Register />
         }
    ]
  },
]);
export default router;