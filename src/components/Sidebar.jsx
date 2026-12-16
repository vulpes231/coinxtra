import React, { useEffect } from "react";
import { authLinks } from "../constants";
import { NavLink, useNavigate } from "react-router-dom";

import { MdHome, MdLogout, MdClose } from "react-icons/md";

import { FaGear, FaMoneyBills, FaMoneyBillTransfer } from "react-icons/fa6";

import { FaUserAlt, FaQuestionCircle } from "react-icons/fa";

import { useDispatch, useSelector } from "react-redux";
import { logoutUser, resetLogout } from "../features/userSlice";
import { resetLogin } from "../features/loginSlice";

const iconMap = {
  dashboard: MdHome,
  deposit: FaMoneyBills,
  withdraw: FaMoneyBillTransfer,
  settings: FaGear,
  profile: FaUserAlt,
  faq: FaQuestionCircle,
};

const Logoutmodal = () => {
  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
      <div className="bg-white rounded-2xl shadow-2xl p-8 flex flex-col items-center gap-4 min-w-[250px]">
        <div className="h-12 w-12 rounded-full border-4 border-yellow-100 border-t-yellow-500 animate-spin" />

        <div className="text-center">
          <h3 className="font-semibold text-slate-800">Logging out</h3>

          <p className="text-xs text-slate-400 mt-1">
            Please wait while we securely sign you out.
          </p>
        </div>
      </div>
    </div>
  );
};

const Sidebar = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { logoutLoading, logoutError, loggedOut } = useSelector(
    (state) => state.user,
  );

  const handleLogout = (e) => {
    e.preventDefault();

    if (!logoutLoading) {
      dispatch(logoutUser());
    }
  };

  useEffect(() => {
    if (loggedOut) {
      // sessionStorage.clear();
      sessionStorage.clear();

      dispatch(resetLogout());
      dispatch(resetLogin());

      window.location.href = "/login";
    }
  }, [loggedOut, dispatch, navigate]);

  return (
    <>
      <aside className="hidden lg:flex fixed left-0 top-[70px] bottom-0 w-[250px] xl:w-[270px] bg-white border-r border-slate-100 z-40 flex-col p-5 overflow-y-auto">
        {/* Navigation Header */}
        <div className="mb-7 px-3">
          <p className="text-[10px] font-bold uppercase tracking-[2px] text-slate-400">
            Main Menu
          </p>
        </div>

        {/* Navigation Links */}
        <nav className="flex flex-col gap-2 flex-1">
          {authLinks.map((link) => {
            const Icon = iconMap[link.id];

            return (
              <NavLink
                to={link.path}
                key={link.id}
                end={link.path === "/dashboard"}
                className={({ isActive }) =>
                  `group flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium capitalize transition-all duration-200 ${
                    isActive
                      ? "bg-yellow-50 text-yellow-700 shadow-sm"
                      : "text-slate-500 hover:bg-slate-50 hover:text-slate-900"
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <span
                      className={`flex h-9 w-9 items-center justify-center rounded-lg transition ${
                        isActive
                          ? "bg-yellow-100 text-yellow-700"
                          : "bg-slate-50 text-slate-500 group-hover:bg-yellow-50 group-hover:text-yellow-600"
                      }`}
                    >
                      {Icon && <Icon size={17} />}
                    </span>

                    <span>{link.name}</span>

                    {isActive && (
                      <span className="ml-auto h-2 w-2 rounded-full bg-yellow-500" />
                    )}
                  </>
                )}
              </NavLink>
            );
          })}
        </nav>

        {/* Bottom Section */}
        <div className="border-t border-slate-100 pt-5 mt-5">
          <button
            type="button"
            onClick={handleLogout}
            disabled={logoutLoading}
            className="group flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-red-500 transition hover:bg-red-50 disabled:opacity-50"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-red-50 transition group-hover:bg-red-100">
              <MdLogout size={19} />
            </span>

            <span>{logoutLoading ? "Logging out..." : "Logout"}</span>
          </button>

          {logoutError && (
            <p className="mt-3 px-4 text-xs text-red-500">{logoutError}</p>
          )}

          <p className="mt-5 px-4 text-[10px] text-slate-400">
            © {new Date().getFullYear()} CoinXtra. All rights reserved.
          </p>
        </div>
      </aside>

      {logoutLoading && <Logoutmodal />}
    </>
  );
};

export default Sidebar;
