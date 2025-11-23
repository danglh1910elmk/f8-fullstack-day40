import Navigation from "@/components/Navigation";
import { Outlet } from "react-router";

export default function DefaultFunction() {
    return (
        <>
            <Navigation />
            <main className="h-screen">
                <Outlet />
            </main>
        </>
    );
}
