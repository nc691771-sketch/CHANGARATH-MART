import { Outlet, useLocation } from "react-router-dom";
import Navbar from "../components/navbar/Navbar";

function UserLayout() {
  const { pathname } = useLocation();

  return (
    <>
      <Navbar />
      {pathname !== "/" && <div aria-hidden="true" className="h-[78px] sm:h-[88px]" />}
      <Outlet />
    </>
  );
}

export default UserLayout;
