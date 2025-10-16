import Header from "./Header";
import { Outlet } from "react-router-dom";
import Footer from "./Footer";

export default function MainLayout() {
  return (
    <div className="w-full">
      <Header />
      <div className="mt-28 lg:mt-10 min-h-screen">
        <Outlet />
      </div>
      <Footer />
    </div>
  );
}
