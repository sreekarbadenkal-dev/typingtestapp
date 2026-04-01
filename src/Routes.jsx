import { createBrowserRouter } from "react-router-dom";
import App from "./App.jsx";
import Select from "./Select.jsx";  
import Result from "./Result.jsx";

const routes=createBrowserRouter(
    [
        {
            path:"/",
            element:<Select></Select>
        },
        {
            path:"/app",
            element:<App></App>
        },
        {
            path:"/result",
            element:<Result></Result>
        }
    ]
);

export default routes;  