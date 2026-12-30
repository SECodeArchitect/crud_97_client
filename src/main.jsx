import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from "./App"
import "bootstrap/dist/css/bootstrap.min.css";  //is sa form ma jo css use hoi ha wo kam kara gi 
import "./index.css";
import {Toaster} from "react-hot-toast"
createRoot(document.getElementById('root')).render(
    <>
    <App/>
    {/* <Toaster/> */}
    {/* <Toaster position='top-center'/> */}
    <Toaster position='top-right'/>   {/*is sa ap ki alert jo ha wo submit button click karna ka bad right side pr dikha gi */}
    </>
)
