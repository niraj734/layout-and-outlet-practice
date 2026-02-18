import { createBrowserRouter } from "react-router-dom";
import Home from "./src/Pages/Home";
import About from "./src/Pages/About";
import Contact from "./src/Pages/Contact";
import Layout from "./Layout";
const router=createBrowserRouter([

    {
       
        path:'/',
        element:<Layout />,
        children:[
            {
                path:"",
                element:<Home />
            },
            {
                path:"about",
                element:<About />
            },
            {
                path:"contact",
                element:<Contact />
            }
        ]
    }
])
export default router
