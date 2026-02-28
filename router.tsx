import { createBrowserRouter } from "react-router-dom";
import Home from "../react2/src/pages/Home";
import Catalogo from "../react2/src/pages/Catalogo";
import Genero from "../react2/src/pages/Genero"
import Individual from "./src/pages/Individual";

const router = createBrowserRouter([
    {
        path: "/",
        element: <Home />
    },
    {
        path: "/catalogo",
        element: <Catalogo/>
    },
    {
        path: "/genero/:genero",
        element: <Genero/>
    },
    {
        path:"/individual/:livrosId",
        element: <Individual/>
    }
])

export default router;