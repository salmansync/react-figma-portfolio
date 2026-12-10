import { Outlet } from "react-router-dom";
import Footer from "./Footer";
import Header from "./Header";

const RootLayout = () => {
  return (
    <div className="min-h-screen bg-main text-white flex flex-col font-Inter">
      <Header />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};

export default RootLayout;
