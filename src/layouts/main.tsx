import Sidebar from "@/components/sidebar";
import {Outlet} from "react-router";

const MainLayout = () => {
    return (
        <main>
            <Sidebar/>

            <div className="content">
                <Outlet/>
            </div>
        </main>
    )
}
export default MainLayout
