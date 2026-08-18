import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";

import { logout } from "../../redux/slices/authSlice";
import type { RootState } from "../../redux/store";

function CandidateNavbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const user = useSelector(
    (state: RootState) => state.auth.user
  );

  const handleLogout = () => {
    dispatch(logout());
    setIsMenuOpen(false);
    navigate("/login", { replace: true });
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `block rounded-lg px-3 py-2 text-sm font-medium transition ${
      isActive
        ? "bg-blue-600 text-white"
        : "text-gray-700 hover:bg-blue-50 hover:text-blue-600"
    }`;

  return (
    <nav className="border-b border-gray-200 bg-white shadow-sm">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          
          <NavLink
            to="/candidate/dashboard"
            onClick={closeMenu}
            className="flex items-center gap-2"
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-600 font-bold text-white">
              JP
            </div>

            <span className="text-xl font-bold text-gray-800">
              JobPortal
            </span>
          </NavLink>

          <div className="hidden items-center gap-1 md:flex">
            <NavLink
              to="/candidate/dashboard"
              className={navLinkClass}
            >
              Dashboard
            </NavLink>

            <NavLink
              to="/candidate/jobs"
              className={navLinkClass}
            >
              Find Jobs
            </NavLink>

            <NavLink
              to="/candidate/saved-jobs"
              className={navLinkClass}
            >
              Saved Jobs
            </NavLink>

            <NavLink
              to="/candidate/applications"
              className={navLinkClass}
            >
              Applications
            </NavLink>

            <NavLink
              to="/candidate/profile"
              className={navLinkClass}
            >
              Profile
            </NavLink>
          </div>

          <div className="hidden items-center gap-4 md:flex">
            <div className="text-right">
              <p className="text-sm font-semibold text-gray-800">
                {user?.name}
              </p>

              <p className="text-xs text-gray-500">
                Candidate
              </p>
            </div>

            <button
              onClick={handleLogout}
              className="rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-red-700"
            >
              Logout
            </button>
          </div>

          <button
            type="button"
            onClick={() => setIsMenuOpen((prev) => !prev)}
            className="rounded-lg p-2 text-gray-700 hover:bg-gray-100 md:hidden"
            aria-label="Toggle navigation menu"
            aria-expanded={isMenuOpen}
          >
            {isMenuOpen ? (
              <svg
                className="h-6 w-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            ) : (
              <svg
                className="h-6 w-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            )}
          </button>
        </div>

        {isMenuOpen && (
          <div className="border-t border-gray-200 py-4 md:hidden">
            <div className="space-y-1">
              <NavLink
                to="/candidate/dashboard"
                onClick={closeMenu}
                className={navLinkClass}
              >
                Dashboard
              </NavLink>

              <NavLink
                to="/candidate/jobs"
                onClick={closeMenu}
                className={navLinkClass}
              >
                Find Jobs
              </NavLink>

              <NavLink
                to="/candidate/saved-jobs"
                onClick={closeMenu}
                className={navLinkClass}
              >
                Saved Jobs
              </NavLink>

              <NavLink
                to="/candidate/applications"
                onClick={closeMenu}
                className={navLinkClass}
              >
                Applications
              </NavLink>

              <NavLink
                to="/candidate/profile"
                onClick={closeMenu}
                className={navLinkClass}
              >
                Profile
              </NavLink>
            </div>

            <div className="mt-4 border-t border-gray-200 pt-4">
              <div className="mb-3">
                <p className="text-sm font-semibold text-gray-800">
                  {user?.name}
                </p>

                <p className="text-xs text-gray-500">
                  Candidate
                </p>
              </div>

              <button
                onClick={handleLogout}
                className="w-full rounded-lg bg-red-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-red-700"
              >
                Logout
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}

export default CandidateNavbar;