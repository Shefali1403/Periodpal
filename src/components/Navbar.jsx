import React, { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { useTracker } from "../context/TrackerContext";

const Navbar = () => {
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const { user, logout, token, isLoading } = useTracker();
  console.log("Navbar User:", user, "Token:", token);

  if (isLoading) return null;

  const toggleMenu = () => setMenuOpen(!menuOpen);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav className="w-full border-b px-4 py-2 flex items-center justify-between bg-white shadow-md sticky top-0 z-50">
      <div className="flex items-center gap-2">
        <img
          src="/images/logo.png"
          alt="Logo"
          className="w-10 h-10 object-contain"
        />
        <span className="font-bold text-lg hidden sm:inline">PeriodPal</span>
      </div>

      <div className="md:hidden">
        <button onClick={toggleMenu}>{menuOpen ? <X /> : <Menu />}</button>
      </div>

      <ul
        className={`md:flex md:items-center md:gap-4 md:static absolute top-[100%] left-0 w-full md:w-auto bg-white md:bg-transparent md:p-0 p-4 flex-col md:flex-row ${
          menuOpen ? "flex" : "hidden"
        }`}
      >
        <li>
          <NavLink
            to="/"
            className={({ isActive }) =>
              isActive
                ? "text-white bg-black rounded-xl px-4 py-1"
                : "text-black hover:bg-black hover:text-white rounded-xl px-4 py-1"
            }
          >
            Home
          </NavLink>
        </li>

        {token && (
          <>
            <li>
              <NavLink
                to="/add-period"
                className={({ isActive }) =>
                  isActive
                    ? "text-white bg-black rounded-xl px-4 py-1"
                    : "text-black hover:bg-black hover:text-white rounded-xl px-4 py-1"
                }
              >
                Add Period
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/add-note"
                className={({ isActive }) =>
                  isActive
                    ? "text-white bg-black rounded-xl px-4 py-1"
                    : "text-black hover:bg-black hover:text-white rounded-xl px-4 py-1"
                }
              >
                Add Note
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/calendar"
                className={({ isActive }) =>
                  isActive
                    ? "text-white bg-black rounded-xl px-4 py-1"
                    : "text-black hover:bg-black hover:text-white rounded-xl px-4 py-1"
                }
              >
                Calendar
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/notes"
                className={({ isActive }) =>
                  isActive
                    ? "text-white bg-black rounded-xl px-4 py-1"
                    : "text-black hover:bg-black hover:text-white rounded-xl px-4 py-1"
                }
              >
                Notes
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/health-history"
                className={({ isActive }) =>
                  isActive
                    ? "text-white bg-black rounded-xl px-4 py-1"
                    : "text-black hover:bg-black hover:text-white rounded-xl px-4 py-1"
                }
              >
                History
              </NavLink>
            </li>
          </>
        )}

        <li>
          {token ? (
            <div className="flex items-center gap-3">
              <span className="text-sm font-medium text-purple-800">
                {user?.username}
              </span>
              <button
                onClick={handleLogout}
                className="text-white bg-red-500 hover:bg-red-700 rounded-xl px-4 py-1"
              >
                Logout
              </button>
            </div>
          ) : (
            <button
              onClick={() => navigate("/login")}
              className="text-white bg-green-500 hover:bg-green-700 rounded-xl px-4 py-1"
            >
              Login
            </button>
          )}
        </li>
      </ul>
    </nav>
  );
};

export default Navbar;
