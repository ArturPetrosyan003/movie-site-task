import {lazy} from "react";
import {createBrowserRouter} from "react-router";
import MainLayout from "@/layouts/main.tsx";

const Home = lazy(() => import("@/pages/home"));

export const router = createBrowserRouter([
    {
        path: "/",
        element: <MainLayout/>,
        children: [
            {
                index: true,
                element: <Home/>,
            },
        ]
    },
]);