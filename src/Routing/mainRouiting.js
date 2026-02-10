import { createBrowserRouter } from "react-router-dom";
import HoverCounterComp from "../components/HoverCounterComp";
import ClickCounter from "../components/ClickCounter";
import DashboardComp from "../layout/DashboardComp";
import MyImagesComp from "../components/MyImageComp";
import AddProductComp from "../CRUD/AddProductComp";
import ProductDetailsComp from "../CRUD/ProductDetailsComp";
import UpdateProductcomp from "../CRUD/UpdateProductcomp";
import PageNotFound from "../layout/PageNotFoundComp"
import DataListComp from "../components/DataListComp";
import HooksComp from "../ReactHooks/HooksComp";
import UseStateComp from "../ReactHooks/UseStateComp";
import ToggleImage from "../components/ToggleComp";

const router =createBrowserRouter([
    {path:"dashboard",element:<DashboardComp/>,children:[
         {path:"myimages",element:<MyImagesComp/>},
    {path:"mycss",element:<ClickCounter/>},
    {path:"Toggle",element:<ToggleImage/>},
    {path:"print",element:<MyImagesComp/> },
    {path:"productdetails",element:<ProductDetailsComp/> },
      {path:"addproducts",element:<AddProductComp/> },
      {path:"updateproducts/:id",element:<UpdateProductcomp/> },
      {path:"datalist",element:<DataListComp/> },
      {path:"Hooks",element:<HooksComp/>,children:[
        {path:"usestate",element:<UseStateComp/>}
      ]}
    
    ]},
 { path: "*", element: <PageNotFound /> }
   
]);
export default router;