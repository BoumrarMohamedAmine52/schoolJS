import { Outlet } from "react-router";
import Footer from "./Footer";
import Header from "./Header";

function AppLayout() {
  const hideFooter =
    ["/login", "/signup", "/forgotPassword"].includes(location.pathname) ||
    location.pathname.startsWith("/resetPassword");

  return (
    <div className="sj" data-theme="light">
      <Header />
      <Outlet />
      {!hideFooter && <Footer />}
    </div>
  );
}

export default AppLayout;
