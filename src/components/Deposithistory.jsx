import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getUserTrnxs } from "../features/trnxSlice";
import { getAccessToken } from "../utils/utils";

import {
  MdOutlineHistory,
  MdOutlineAccountBalanceWallet,
  MdCheckCircle,
  MdPending,
  MdCancel,
} from "react-icons/md";

import { format } from "date-fns";

const Deposithistory = () => {
  const dispatch = useDispatch();
  const accessToken = getAccessToken();

  const { userTrnxs } = useSelector((state) => state.trnx);

  const deposits =
    (userTrnxs || [])?.filter((trnx) =>
      trnx.type?.toLowerCase().includes("deposit"),
    ) || [];

  useEffect(() => {
    if (accessToken) {
      dispatch(getUserTrnxs());
    }
  }, [accessToken, dispatch]);

  const formatAmount = (amount) => {
    return new Intl.NumberFormat("en-US", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(Number(amount) || 0);
  };

  const getStatus = (status) => {
    const value = status?.toLowerCase();

    if (["completed", "success", "successful", "approved"].includes(value)) {
      return {
        label: status,
        style: "bg-green-50 text-green-600",
        icon: <MdCheckCircle size={15} />,
      };
    }

    if (["pending", "processing"].includes(value)) {
      return {
        label: status,
        style: "bg-yellow-50 text-yellow-700",
        icon: <MdPending size={15} />,
      };
    }

    if (["failed", "rejected", "cancelled", "canceled"].includes(value)) {
      return {
        label: status,
        style: "bg-red-50 text-red-600",
        icon: <MdCancel size={15} />,
      };
    }

    return {
      label: status || "Unknown",
      style: "bg-slate-100 text-slate-600",
      icon: null,
    };
  };

  const formatDate = (date) => {
    if (!date) return "-";

    const parsed = new Date(date);

    return Number.isNaN(parsed.getTime()) ? "-" : format(parsed, "dd MMM yyyy");
  };

  return (
    <div className="w-full min-w-0">
      {/* Header */}
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 flex items-center justify-center rounded-xl bg-yellow-50 text-yellow-600">
            <MdOutlineHistory size={22} />
          </div>

          <div>
            <h3 className="font-semibold text-slate-800">Recent Deposits</h3>

            <p className="text-xs text-slate-400">Your deposit transactions</p>
          </div>
        </div>

        <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">
          {deposits.length} Total
        </span>
      </div>

      {/* Table */}
      <div className="w-full overflow-x-auto rounded-xl border border-slate-100">
        <table className="w-full min-w-[480px] text-left">
          <thead>
            <tr className="bg-slate-50 text-[11px] uppercase tracking-wider text-slate-500">
              <th className="px-4 py-4 font-semibold">Transaction</th>

              <th className="px-4 py-4 font-semibold">Amount</th>

              <th className="px-4 py-4 font-semibold">Date</th>

              <th className="px-4 py-4 font-semibold">Status</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-100">
            {!deposits.length ? (
              <tr>
                <td colSpan={4} className="py-12 text-center">
                  <div className="flex flex-col items-center gap-3">
                    <div className="w-14 h-14 rounded-full bg-slate-50 flex items-center justify-center">
                      <MdOutlineAccountBalanceWallet
                        size={28}
                        className="text-slate-300"
                      />
                    </div>

                    <div>
                      <p className="text-sm font-semibold text-slate-700">
                        No deposits yet
                      </p>

                      <p className="text-xs text-slate-400 mt-1">
                        Your deposit transactions will appear here.
                      </p>
                    </div>
                  </div>
                </td>
              </tr>
            ) : (
              deposits.map((trnx, index) => {
                const status = getStatus(trnx.status);

                return (
                  <tr
                    key={trnx._id || index}
                    className="transition hover:bg-slate-50"
                  >
                    {/* Transaction */}
                    <td className="px-4 py-4">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-lg bg-green-50 flex items-center justify-center text-green-600">
                          <MdOutlineAccountBalanceWallet size={17} />
                        </div>

                        <div>
                          <p className="text-xs font-semibold capitalize text-slate-700">
                            {trnx.type}
                          </p>

                          <p className="text-[10px] text-slate-400">Deposit</p>
                        </div>
                      </div>
                    </td>

                    {/* Amount */}
                    <td className="px-4 py-4">
                      <p className="text-sm font-semibold text-green-600 whitespace-nowrap">
                        +${formatAmount(trnx.amount)}
                      </p>
                    </td>

                    {/* Date */}
                    <td className="px-4 py-4">
                      <p className="text-xs text-slate-500 whitespace-nowrap">
                        {formatDate(trnx.dateCreated || trnx.createdAt)}
                      </p>
                    </td>

                    {/* Status */}
                    <td className="px-4 py-4">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[10px] font-semibold capitalize whitespace-nowrap ${status.style}`}
                      >
                        {status.icon}
                        {status.label}
                      </span>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {/* Footer */}
      {deposits.length > 0 && (
        <div className="flex items-center justify-between mt-4">
          <p className="text-xs text-slate-400">
            Showing {deposits.length} deposit transactions
          </p>

          <span className="text-xs font-medium text-slate-500">USD</span>
        </div>
      )}
    </div>
  );
};

export default Deposithistory;
