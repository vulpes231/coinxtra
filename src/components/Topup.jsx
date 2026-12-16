import React, { useEffect } from "react";
import { btc } from "../assets";
import { FaWallet, FaArrowUpRightFromSquare } from "react-icons/fa6";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { getAccessToken } from "../utils/utils";
import { getUserWallet } from "../features/walletSlice";
import { getBtcData } from "../features/coinSlice";

const Topup = ({ user }) => {
  const dispatch = useDispatch();

  const { userWallet } = useSelector((state) => state.wallet);
  const { btcData } = useSelector((state) => state.coin);

  const accessToken = getAccessToken();

  useEffect(() => {
    if (accessToken) {
      dispatch(getUserWallet());
      dispatch(getBtcData());
    }
  }, [accessToken, dispatch]);

  const balance = Number(userWallet?.balance?.available ?? 0);
  const btcPrice = Number(btcData?.bitcoin?.usd ?? 0);

  const coinAmount =
    btcPrice > 0 && Number.isFinite(balance) ? balance / btcPrice : 0;

  const formatUSD = (amount) =>
    new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(Number.isFinite(amount) ? amount : 0);

  return (
    <div className="w-full space-y-5 font-[Poppins]">
      <div>
        <h3 className="text-base font-semibold text-slate-800">
          Available balance
        </h3>
        <p className="mt-1 text-xs text-slate-400">
          Your current wallet overview
        </p>
      </div>

      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-slate-900 via-slate-800 to-slate-950 p-5 text-white shadow-lg">
        <div className="absolute -right-10 -top-10 h-36 w-36 rounded-full bg-yellow-500/10 blur-2xl" />

        <div className="relative flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/10">
              <img src={btc} alt="Bitcoin" className="h-6 w-6 object-contain" />
            </div>

            <div>
              <p className="text-sm font-medium">Bitcoin wallet</p>
              <p className="text-xs text-slate-400">USD balance</p>
            </div>
          </div>

          <span className="rounded-full bg-yellow-500/15 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-yellow-400">
            BTC
          </span>
        </div>

        <div className="relative mt-6">
          <p className="text-xs text-slate-400">Available balance</p>
          <h2 className="mt-1 text-3xl font-bold tracking-tight">
            {formatUSD(balance)}
          </h2>

          <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-4">
            <span className="text-xs text-slate-400">BTC equivalent</span>
            <span className="text-sm font-semibold text-yellow-400">
              {coinAmount.toFixed(6)} BTC
            </span>
          </div>
        </div>
      </div>

      <div className="rounded-xl border border-slate-100 bg-slate-50 p-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-green-100 text-green-600">
            <FaWallet />
          </div>

          <div className="min-w-0 flex-1">
            <p className="text-xs text-slate-400">Linked wallet address</p>
            <p className="mt-1 break-all text-sm font-medium text-slate-700">
              {user?.bindAddress || "No wallet address linked"}
            </p>
          </div>
        </div>
      </div>

      <Link
        to="/deposit"
        className="flex w-full items-center justify-center gap-2 rounded-xl bg-yellow-500 px-5 py-3 text-sm font-semibold capitalize text-white shadow-sm transition hover:bg-yellow-600"
      >
        Top up wallet
        <FaArrowUpRightFromSquare className="text-xs" />
      </Link>
    </div>
  );
};

export default Topup;
