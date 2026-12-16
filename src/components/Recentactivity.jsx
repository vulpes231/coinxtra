import React, { useEffect, useState } from "react";
import { recentActivities } from "../constants";
import {
  FaArrowDown,
  FaArrowUp,
  FaArrowRightArrowLeft,
  FaClock,
} from "react-icons/fa6";

const Recentactivity = () => {
  const displayCount = 8;
  const [startIndex, setStartIndex] = useState(0);

  const activities = Array.isArray(recentActivities) ? recentActivities : [];

  // Rotate activities every 5 seconds
  useEffect(() => {
    if (activities.length <= displayCount) return;

    const interval = setInterval(() => {
      setStartIndex((current) =>
        current + displayCount >= activities.length
          ? 0
          : current + displayCount,
      );
    }, 5000);

    return () => clearInterval(interval);
  }, [activities.length]);

  // Display only the current batch of 8
  const visibleActivities = activities.slice(
    startIndex,
    startIndex + displayCount,
  );

  const maskUsername = (username = "") => {
    if (!username) return "Anonymous";

    if (username.length <= 2) return `${username[0] || ""}***`;

    return `${username.slice(0, 2)}****${username.slice(-1)}`;
  };

  const formatAmount = (amount) => {
    const value = Number(amount);

    if (!Number.isFinite(value)) return "$0.00";

    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(value);
  };

  const getActivityStyle = (type) => {
    switch (type?.toLowerCase()) {
      case "deposit":
        return {
          icon: <FaArrowDown />,
          color: "bg-green-50 text-green-600",
          label: "Deposit",
          amountColor: "text-green-600",
        };

      case "withdrawal":
        return {
          icon: <FaArrowUp />,
          color: "bg-red-50 text-red-500",
          label: "Withdrawal",
          amountColor: "text-red-500",
        };

      default:
        return {
          icon: <FaArrowRightArrowLeft />,
          color: "bg-yellow-50 text-yellow-600",
          label: type || "Transaction",
          amountColor: "text-slate-700",
        };
    }
  };

  return (
    <div className="w-full min-w-0 overflow-hidden rounded-b-2xl bg-white font-[Poppins]">
      {visibleActivities.length > 0 ? (
        <>
          {/* Desktop table */}
          <div className="hidden overflow-x-auto md:block">
            <table className="w-full min-w-[600px]">
              <thead>
                <tr className="border-b border-slate-100 bg-slate-50/70 text-left">
                  <th className="px-5 py-4 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                    User
                  </th>
                  <th className="px-5 py-4 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                    Amount
                  </th>
                  <th className="px-5 py-4 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                    Activity
                  </th>
                  <th className="px-5 py-4 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                    Date
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100">
                {visibleActivities.map((act, index) => {
                  const style = getActivityStyle(act.type);

                  return (
                    <tr
                      key={`${startIndex}-${index}`}
                      className="animate-[fadeIn_0.5s_ease-in-out] transition hover:bg-slate-50/70"
                    >
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-3">
                          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-slate-100 text-xs font-semibold uppercase text-slate-600">
                            {act.username?.charAt(0) || "U"}
                          </div>

                          <span className="text-sm font-medium text-slate-600">
                            {maskUsername(act.username)}
                          </span>
                        </div>
                      </td>

                      <td
                        className={`px-5 py-4 text-sm font-semibold ${style.amountColor}`}
                      >
                        {formatAmount(act.amount)}
                      </td>

                      <td className="px-5 py-4">
                        <span
                          className={`inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-[11px] font-semibold ${style.color}`}
                        >
                          {style.icon}
                          {style.label}
                        </span>
                      </td>

                      <td className="px-5 py-4 text-xs text-slate-400">
                        {act.date || "N/A"}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Mobile activity cards */}
          <div className="divide-y divide-slate-100 md:hidden">
            {visibleActivities.map((act, index) => {
              const style = getActivityStyle(act.type);

              return (
                <div
                  key={`${startIndex}-${index}`}
                  className="flex items-center justify-between gap-3 p-4 animate-[fadeIn_0.5s_ease-in-out]"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <div
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${style.color}`}
                    >
                      {style.icon}
                    </div>

                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-slate-700">
                        {maskUsername(act.username)}
                      </p>

                      <p className="mt-1 text-xs capitalize text-slate-400">
                        {style.label}
                      </p>

                      <p className="mt-1 flex items-center gap-1 text-[10px] text-slate-400">
                        <FaClock />
                        {act.date || "N/A"}
                      </p>
                    </div>
                  </div>

                  <p
                    className={`shrink-0 text-sm font-semibold ${style.amountColor}`}
                  >
                    {formatAmount(act.amount)}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Activity pagination indicator */}
          <div className="flex items-center justify-between border-t border-slate-100 px-5 py-3">
            <p className="text-[11px] text-slate-400">
              Showing {startIndex + 1}–
              {Math.min(startIndex + displayCount, activities.length)} of{" "}
              {activities.length} activities
            </p>

            <div className="flex items-center gap-1">
              {Array.from(
                { length: Math.ceil(activities.length / displayCount) },
                (_, index) => (
                  <span
                    key={index}
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      Math.floor(startIndex / displayCount) === index
                        ? "w-5 bg-yellow-500"
                        : "w-1.5 bg-slate-200"
                    }`}
                  />
                ),
              )}
            </div>
          </div>
        </>
      ) : (
        <div className="flex flex-col items-center justify-center px-5 py-12 text-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-slate-50 text-slate-300">
            <FaClock className="text-xl" />
          </div>

          <h3 className="mt-4 text-sm font-semibold text-slate-700">
            No recent activity
          </h3>

          <p className="mt-1 text-xs text-slate-400">
            Transactions will appear here when available.
          </p>
        </div>
      )}
    </div>
  );
};

export default Recentactivity;
