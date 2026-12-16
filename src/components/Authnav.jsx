import React, { useEffect, useState } from "react";
import Logo from "./Logo";

import { format } from "date-fns";
import { MdMailOutline, MdNotificationsNone } from "react-icons/md";
import { CgClose, CgMenu } from "react-icons/cg";

import Authmenu from "./Authmenu";
import { getAccessToken } from "../utils/utils";
import { useDispatch, useSelector } from "react-redux";
import { getUser } from "../features/userSlice";
import Alertmodal from "./Alertmodal";
import { getUserAlerts } from "../features/alertSlice";

const Authnav = () => {
  const dispatch = useDispatch();

  const [showMenu, setShowMenu] = useState(false);
  const [showNotifcation, setShowNotification] = useState(false);
  const [currentTime, setCurrentTime] = useState(new Date());

  const { user } = useSelector((state) => state.user);
  const { notifications } = useSelector((state) => state.alert);

  const accessToken = getAccessToken();

  const currentDate = format(currentTime, "dd/MM/yyyy");
  const formattedTime = format(currentTime, "hh:mm:ss a");

  const unreadCount =
    (notifications &&
      notifications > 0 &&
      notifications?.filter((nt) => nt.status === "unread").length) ||
    0;

  const handleShowMenu = () => {
    setShowMenu((prev) => !prev);
  };

  const closeMenu = () => {
    setShowMenu(false);
  };

  const handleNotification = () => {
    setShowNotification((prev) => !prev);
    setShowMenu(false);
  };

  const closeNotification = () => {
    setShowNotification(false);
  };

  useEffect(() => {
    if (accessToken) {
      dispatch(getUser());
      dispatch(getUserAlerts());
    }
  }, [dispatch, accessToken]);

  // Live clock
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  // Close mobile menu when screen becomes desktop-sized
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setShowMenu(false);
      }
    };

    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <header className="fixed top-0 left-0 z-[1000] h-[70px] w-full border-b border-slate-100 bg-white/95 backdrop-blur-md shadow-sm px-4 md:px-8 lg:px-10">
      <nav className="flex h-full w-full items-center justify-between">
        {/* Logo */}
        <div className="flex items-center">
          <Logo />
        </div>

        {/* Right Section */}
        <div className="flex items-center gap-3 md:gap-6">
          {/* Date and Time */}
          <div className="hidden md:flex flex-col items-end font-[Poppins]">
            <span className="text-sm font-semibold text-slate-700">
              {currentDate}
            </span>

            <span className="text-xs text-slate-400 tabular-nums">
              {formattedTime}
            </span>
          </div>

          {/* Notification */}
          <button
            type="button"
            onClick={handleNotification}
            aria-label="View notifications"
            className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-slate-50 text-slate-600 transition hover:bg-yellow-50 hover:text-yellow-600"
          >
            <MdMailOutline size={23} />

            {unreadCount > 0 && (
              <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full border-2 border-white bg-red-500 px-1 text-[10px] font-bold text-white">
                {unreadCount > 99 ? "99+" : unreadCount}
              </span>
            )}
          </button>

          {/* User Welcome */}
          <div className="hidden sm:flex items-center gap-3 border-l border-slate-100 pl-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-yellow-100 text-yellow-700 font-bold uppercase">
              {user?.username?.charAt(0) || "U"}
            </div>

            <div className="flex flex-col font-[Poppins]">
              <span className="text-[10px] uppercase tracking-wider text-slate-400">
                Welcome back
              </span>

              <span className="max-w-[130px] truncate text-sm font-semibold capitalize text-slate-800">
                {user?.username || "User"}
              </span>
            </div>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={handleShowMenu}
            aria-label={showMenu ? "Close menu" : "Open menu"}
            aria-expanded={showMenu}
            className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-50 text-slate-700 transition hover:bg-yellow-50 hover:text-yellow-600 lg:hidden"
          >
            {showMenu ? <CgClose size={23} /> : <CgMenu size={23} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {showMenu && (
          <div className="absolute left-0 top-[70px] w-full border-t border-slate-100 bg-white shadow-xl lg:hidden">
            <Authmenu close={closeMenu} />
          </div>
        )}

        {/* Notifications */}
        {showNotifcation && (
          <Alertmodal alerts={notifications} close={closeNotification} />
        )}
      </nav>
    </header>
  );
};

export default Authnav;
