import { Outlet } from "react-router";
import NavBar from "./NavBar";
import Footer from "./Footer";
import BackButton from "./BackButton";

function Layout() {
  return (
    <>
      <div className="mx-auto max-w-full flex flex-col min-h-screen">
        <NavBar />
        <div className="flex flex-col items-start">
          <BackButton />
          <main className="min-h-screen flex items-center justify-center w-full">
            <Outlet />
          </main>
          <BackButton />
        </div>
        <Footer />
      </div>
    </>
  );
}

export default Layout;
