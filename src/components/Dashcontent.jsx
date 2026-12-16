import React, { useEffect } from "react";
import {
  FaArrowTrendDown,
  FaArrowTrendUp,
  FaCrown,
  FaWallet,
  FaMoneyBillTransfer,
} from "react-icons/fa6";
import { MdOutlinePayments } from "react-icons/md";
import { GrTransaction } from "react-icons/gr";
import { useDispatch, useSelector } from "react-redux";
import { getCoinData } from "../features/coinSlice";
import { btc, eth, usdt, doge, ltc, tron } from "../assets";
import Recentactivity from "./Recentactivity";
import Dashwallet from "./Dashwallet";
import { Link } from "react-router-dom";

const coins = [
  { name: "bitcoin", symbol: "BTC", img: btc },
  { name: "ethereum", symbol: "ETH", img: eth },
  { name: "tether", symbol: "USDT", img: usdt },
  { name: "dogecoin", symbol: "DOGE", img: doge },
  { name: "litecoin", symbol: "LTC", img: ltc },
  { name: "tron", symbol: "TRX", img: tron },
];

const formatPrice = (value) => {
  const price = Number(value);

  if (!Number.isFinite(price)) return "--";

  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
    maximumFractionDigits: price < 1 ? 6 : 2,
  }).format(price);
};

const Topcoin = ({ coinName, symbol, price, change, img }) => {
  const isPositive = change >= 0;

  return (
    <div className="flex items-center justify-between gap-3 rounded-xl px-3 py-3 transition hover:bg-slate-50">
      <div className="flex min-w-0 flex-1 items-center gap-3">
        <img
          src={img}
          alt={coinName}
          className="h-9 w-9 shrink-0 object-contain"
        />

        <div className="min-w-0">
          <p className="truncate text-sm font-semibold capitalize text-slate-700">
            {coinName}
          </p>
          <p className="text-[11px] font-medium text-slate-400">{symbol}</p>
        </div>
      </div>

      <div className="text-right">
        <p className="text-sm font-semibold text-slate-700">{price}</p>

        <p
          className={`mt-1 flex items-center justify-end gap-1 text-xs font-medium ${
            isPositive ? "text-green-600" : "text-red-500"
          }`}
        >
          {isPositive ? <FaArrowTrendUp /> : <FaArrowTrendDown />}
          {Math.abs(change).toFixed(2)}%
        </p>
      </div>
    </div>
  );
};

const Dashcontent = ({ user }) => {
  const dispatch = useDispatch();

  const { coinData, getCoinLoading, getCoinError } = useSelector(
    (state) => state.coin,
  );

  useEffect(() => {
    dispatch(getCoinData());
  }, [dispatch]);

  const coinList = coins.map((coin) => {
    const data = coinData?.[coin.name];

    return {
      ...coin,
      price: data?.usd,
      change: Number(data?.usd_24h_change ?? 0),
    };
  });

  const sortedCoins = [...coinList].sort((a, b) => b.change - a.change);

  const maskedEmail = (email) => {
    if (!email || typeof email !== "string") return "Not available";

    const [name, domain] = email.split("@");

    if (!domain) return email;

    return `${name.slice(0, 3)}***@${domain}`;
  };

  const quickActions = [
    {
      title: "Deposit",
      description: "Add funds",
      icon: <FaMoneyBillTransfer />,
      path: "/deposit",
      color: "bg-green-50 text-green-600",
    },
    {
      title: "Withdraw",
      description: "Cash out",
      icon: <MdOutlinePayments />,
      path: "/withdraw",
      color: "bg-red-50 text-red-500",
    },
    {
      title: "Transfer",
      description: "Move funds",
      icon: <GrTransaction />,
      path: null,
      color: "bg-cyan-50 text-cyan-600",
    },
    {
      title: "Level",
      description: "Account level",
      icon: <FaCrown />,
      path: "/profile",
      color: "bg-yellow-50 text-yellow-600",
    },
  ];
  const lastName = user?.lastName?.trim().split(/\s+/)[0] || "";

  return (
    <div className="w-full min-w-0 space-y-6 p-3 sm:p-4 md:p-6">
      <div className="grid min-w-0 grid-cols-1 gap-6 xl:grid-cols-3">
        {/* Main dashboard */}
        <div className="flex min-w-0 flex-col gap-6 xl:col-span-2">
          {/* Welcome card */}
          <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-slate-900 to-slate-800 p-6 text-white shadow-sm md:p-8">
            <div className="absolute -right-10 -top-16 h-48 w-48 rounded-full bg-yellow-500/10 blur-2xl" />

            <div className="relative z-10">
              <p className="text-sm text-slate-400">Welcome back,</p>

              <h2 className="mt-2 text-2xl font-bold capitalize md:text-3xl">
                {lastName || "User"}
              </h2>

              <div className="mt-4 flex flex-wrap items-center gap-3">
                <span className="flex items-center gap-2 rounded-full border border-yellow-500/20 bg-yellow-500/10 px-3 py-1.5 text-xs font-medium text-yellow-400">
                  <FaCrown />
                  Level {user?.level ?? "N/A"}
                </span>

                <span
                  className={`rounded-full px-3 py-1.5 text-xs font-medium ${
                    user?.isActive
                      ? "bg-green-500/10 text-green-400"
                      : "bg-red-500/10 text-red-400"
                  }`}
                >
                  {user?.isActive ? "Active account" : "Inactive account"}
                </span>
              </div>
            </div>
          </div>

          {/* Wallet */}
          <div className="min-w-0">
            <Dashwallet />
          </div>

          {/* Recent activity */}
          <div className="min-w-0 overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm">
            <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
              <div>
                <h3 className="text-base font-semibold text-slate-800">
                  Recent activity
                </h3>
                <p className="mt-1 text-xs text-slate-400">
                  Your latest account transactions
                </p>
              </div>

              <span className="rounded-lg bg-yellow-50 p-2 text-yellow-600">
                <FaWallet />
              </span>
            </div>

            <div className="min-w-0 overflow-x-auto">
              <Recentactivity />
            </div>
          </div>
        </div>

        {/* Right column */}
        <div className="flex min-w-0 flex-col gap-6">
          {/* Quick actions */}
          <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
            <div className="mb-5">
              <h3 className="text-base font-semibold text-slate-800">
                Manage assets
              </h3>
              <p className="mt-1 text-xs text-slate-400">
                Quick access to your account
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {quickActions.map((action) => {
                const content = (
                  <>
                    <span
                      className={`flex h-12 w-12 items-center justify-center rounded-xl text-lg ${action.color}`}
                    >
                      {action.icon}
                    </span>

                    <div className="mt-3 text-left">
                      <p className="text-sm font-semibold text-slate-700">
                        {action.title}
                      </p>
                      <p className="mt-1 text-[11px] text-slate-400">
                        {action.description}
                      </p>
                    </div>
                  </>
                );

                return action.path ? (
                  <Link
                    key={action.title}
                    to={action.path}
                    className="rounded-xl border border-slate-100 p-3 transition hover:border-yellow-200 hover:bg-yellow-50/30"
                  >
                    {content}
                  </Link>
                ) : (
                  <div
                    key={action.title}
                    className="cursor-not-allowed rounded-xl border border-slate-100 p-3 opacity-60"
                    title="Transfer is not currently available"
                  >
                    {content}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Account information */}
          <div className="overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm">
            <div className="border-b border-slate-100 px-5 py-4">
              <h3 className="text-base font-semibold text-slate-800">
                Account information
              </h3>
              <p className="mt-1 text-xs text-slate-400">
                Your registered details
              </p>
            </div>

            <div className="space-y-5 p-5">
              <div>
                <p className="text-[11px] font-medium uppercase tracking-wider text-slate-400">
                  Email address
                </p>
                <p className="mt-1 break-all text-sm font-medium text-slate-700">
                  {maskedEmail(user?.email)}
                </p>
              </div>

              <div>
                <p className="text-[11px] font-medium uppercase tracking-wider text-slate-400">
                  Full name
                </p>
                <p className="mt-1 text-sm font-medium capitalize text-slate-700">
                  {user?.fullname ||
                    `${user?.firstName || ""} ${user?.lastName || ""}`.trim() ||
                    "Not available"}
                </p>
              </div>

              <div>
                <p className="text-[11px] font-medium uppercase tracking-wider text-slate-400">
                  Account status
                </p>

                <span
                  className={`mt-2 inline-flex rounded-full px-3 py-1 text-xs font-medium ${
                    user?.isActive
                      ? "bg-green-50 text-green-600"
                      : "bg-red-50 text-red-500"
                  }`}
                >
                  {user?.isActive ? "Active" : "Inactive"}
                </span>
              </div>

              <Link
                to="/profile"
                className="block border-t border-slate-100 pt-4 text-center text-xs font-semibold text-yellow-600 transition hover:text-yellow-700"
              >
                View profile
              </Link>
            </div>
          </div>

          {/* Top movers */}
          <div className="overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm">
            <div className="border-b border-slate-100 px-5 py-4">
              <h3 className="text-base font-semibold text-slate-800">
                Top market movers
              </h3>
              <p className="mt-1 text-xs text-slate-400">
                Cryptocurrency performance · 24 hours
              </p>
            </div>

            <div className="p-3">
              {getCoinLoading && !coinData?.bitcoin ? (
                <div className="space-y-4 p-3">
                  {[1, 2, 3, 4].map((item) => (
                    <div
                      key={item}
                      className="flex animate-pulse items-center justify-between"
                    >
                      <div className="flex items-center gap-3">
                        <div className="h-9 w-9 rounded-full bg-slate-100" />
                        <div className="space-y-2">
                          <div className="h-3 w-20 rounded bg-slate-100" />
                          <div className="h-2 w-10 rounded bg-slate-100" />
                        </div>
                      </div>
                      <div className="h-3 w-16 rounded bg-slate-100" />
                    </div>
                  ))}
                </div>
              ) : getCoinError && !coinData?.bitcoin ? (
                <p className="px-3 py-6 text-center text-xs text-red-500">
                  Unable to load market data.
                </p>
              ) : (
                sortedCoins.map((coin) => (
                  <Topcoin
                    key={coin.symbol}
                    coinName={coin.name}
                    symbol={coin.symbol}
                    img={coin.img}
                    price={formatPrice(coin.price)}
                    change={coin.change}
                  />
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashcontent;
