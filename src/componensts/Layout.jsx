// src/components/Layout.jsx (optional - cleaner layout)
import { Outlet } from "react-router";
import NavBar from "./NavBar";
import Footer from "./Footer";
import BackButton from "./BackButton";

function Layout() {
  return (
    <>
      <div className="mx-auto max-w-full flex flex-col min-h-screen">
        <NavBar />
        <div className="flex flex-col items-start flex-1">
          <BackButton />
          <main className="w-full">
            <Outlet />
          </main>
        </div>
        <Footer />
      </div>
    </>
  );
}

export default Layout;
