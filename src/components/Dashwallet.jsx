import React, { useEffect, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getAccessToken } from "../utils/utils";
import { getUserWallet } from "../features/walletSlice";
import { btc } from "../assets";
import { getBtcData } from "../features/coinSlice";
import { FaWallet, FaArrowUpRightFromSquare } from "react-icons/fa6";
import { Link } from "react-router-dom";

const Dashwallet = () => {
  const accessToken = getAccessToken();
  const dispatch = useDispatch();

  const { userWallet } = useSelector((state) => state.wallet);
  const { btcData } = useSelector((state) => state.coin);

  useEffect(() => {
    if (accessToken) {
      dispatch(getUserWallet());
      dispatch(getBtcData());
    }
  }, [accessToken, dispatch]);

  // Safely select the first wallet
  const activeWallet = useMemo(() => {
    if (Array.isArray(userWallet)) {
      return userWallet[0] || {};
    }

    return userWallet || {};
  }, [userWallet]);

  const availableBalance = Number(activeWallet?.balance?.available ?? 0);

  const btcPrice = Number(btcData?.bitcoin?.usd ?? 0);

  const coinAmount =
    btcPrice > 0 && Number.isFinite(availableBalance)
      ? availableBalance / btcPrice
      : 0;

  const formatUSD = (value) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(Number.isFinite(value) ? value : 0);
  };

  const formattedBtcPrice = formatUSD(btcPrice);

  return (
    <div className="grid w-full min-w-0 grid-cols-1 gap-5 md:grid-cols-2 font-[Poppins]">
      {/* Wallet card */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-slate-900 via-slate-800 to-slate-950 p-6 text-white shadow-sm">
        <div className="absolute -right-10 -top-10 h-36 w-36 rounded-full bg-yellow-500/10 blur-2xl" />

        <div className="relative z-10">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-medium uppercase tracking-widest text-slate-400">
                Account wallet
              </p>
              <h3 className="mt-1 text-lg font-semibold">
                {activeWallet?.coin?.name || "Bitcoin"}
              </h3>
            </div>

            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/10">
              <img src={btc} alt="Bitcoin" className="h-7 w-7 object-contain" />
            </div>
          </div>

          <div className="mt-6">
            <p className="text-xs text-slate-400">Wallet balance</p>

            <h2 className="mt-2 break-all text-2xl font-bold tracking-tight sm:text-3xl">
              {coinAmount.toFixed(6)}
              <span className="ml-2 text-sm font-medium text-yellow-400">
                {activeWallet?.coin?.symbol || "BTC"}
              </span>
            </h2>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-4">
              <span className="text-xs text-slate-400">
                Current market price
              </span>

              <span className="text-sm font-semibold text-white">
                {formattedBtcPrice}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Available balance card */}
      <div className="flex flex-col justify-between rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs font-medium uppercase tracking-widest text-slate-400">
              Available balance
            </p>

            <h3 className="mt-2 text-2xl font-bold tracking-tight text-slate-800">
              {formatUSD(availableBalance)}
            </h3>
          </div>

          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-green-50 text-green-600">
            <FaWallet className="text-xl" />
          </div>
        </div>

        <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4">
          <span className="text-xs text-slate-400">Wallet available funds</span>

          <span className="rounded-full bg-green-50 px-3 py-1 text-xs font-semibold text-green-600">
            Available
          </span>
        </div>

        <div className="mt-5 flex gap-3">
          <Link
            to="/deposit"
            className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-yellow-500 px-3 py-3 text-xs font-semibold text-white transition hover:bg-yellow-600"
          >
            Add funds
            <FaArrowUpRightFromSquare />
          </Link>

          <Link
            to="/withdraw"
            className="flex flex-1 items-center justify-center rounded-xl border border-slate-200 px-3 py-3 text-xs font-semibold text-slate-600 transition hover:bg-slate-50"
          >
            Withdraw
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Dashwallet;
