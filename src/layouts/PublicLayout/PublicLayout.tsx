import { Header } from "../../components/Header/Header"
import { Footer } from "../../components/Footer/Footer"
import { Outlet } from "react-router";

export function PublicLayout() {

    return (
        <>
            <div className="publicLayout">
                <Header />

                <main>
                    <Outlet />
                </main>

                <Footer />
            </div>
        </>
    );
}