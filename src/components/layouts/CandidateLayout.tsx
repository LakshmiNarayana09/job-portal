import { Outlet } from "react-router-dom";

import CandidateNavbar from "./CandidateNavbar";

function CandidateLayout() {
  return (
    <div className="min-h-screen bg-gray-100">
      <CandidateNavbar />

      <main>
        <Outlet />
      </main>
    </div>
  );
}

export default CandidateLayout;