import { Outlet, useLocation } from "react-router";
import Footer from "./Footer";
import Header from "./Header";

function AppLayout() {
  const location = useLocation();
  return (
    <div className="sj" data-theme="light">
      <Header />
      <Outlet />
      {location.pathname === "login" ||
        (location.pathname === "signup" && <Footer />)}
    </div>
  );
}

export default AppLayout;
