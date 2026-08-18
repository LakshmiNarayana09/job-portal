import { Outlet } from "react-router-dom";

import HRNavbar from "./HRNavbar";

function HRLayout() {
  return (
    <div className="min-h-screen bg-gray-100">
      <HRNavbar />

      <main>
        <Outlet />
      </main>
    </div>
  );
}

export default HRLayout;