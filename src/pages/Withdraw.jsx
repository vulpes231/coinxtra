import React, { useEffect, useState } from "react";
import { Sidebar, Withrawhistory } from "../components";

import { TbPigMoney } from "react-icons/tb";
import { IoWalletOutline } from "react-icons/io5";

import {
  MdOutlineAccountBalanceWallet,
  MdCurrencyBitcoin,
  MdInfoOutline,
  MdCheckCircle,
  MdOutlineSecurity,
} from "react-icons/md";

import { getAccessToken } from "../utils/utils";
import { useDispatch, useSelector } from "react-redux";
import { getUser } from "../features/userSlice";
import { getUserWallet } from "../features/walletSlice";
import { getBtcData } from "../features/coinSlice";

import { resetWithdraw, withdrawFunds } from "../features/trnxSlice";

import { useNavigate } from "react-router-dom";

const Withdraw = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const accessToken = getAccessToken();

  const { user } = useSelector((state) => state.user);
  const { userWallet } = useSelector((state) => state.wallet);
  const { btcData } = useSelector((state) => state.coin);

  const { withdrawError, withdrawLoading, withdrawSuccess } = useSelector(
    (state) => state.trnx,
  );

  const [form, setForm] = useState({
    amount: "",
    walletAddress: "",
    pin: "",
    fromWallet: "",
  });

  const [error, setError] = useState("");
  const [trnxFee, setTrnxFee] = useState(0);

  const wallets = Array.isArray(userWallet) ? userWallet : [];

  // Selected wallet
  const activeWallet =
    wallets.find((wallet) => wallet._id === form.fromWallet) ||
    wallets[0] ||
    {};

  const availableBalance = Number(activeWallet?.balance?.available) || 0;

  // Exchange rate
  const btcRate = Number(btcData?.bitcoin?.usd);
  const amount = Number(form.amount);

  const coinAmount = amount > 0 && btcRate > 0 ? amount / btcRate : 0;

  // Withdrawal fee
  const fee = Number(user?.withdrawalFee) || 0;

  // Format balance
  const formattedBalance = new Intl.NumberFormat("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(availableBalance);

  const formattedCoinAmount = coinAmount.toFixed(8);

  // Handle input
  const handleInput = (e) => {
    const { name, value } = e.target;

    setError("");

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Handle withdrawal
  const handleSubmit = (e) => {
    e.preventDefault();

    if (withdrawLoading || withdrawSuccess) return;

    setError("");

    if (!form.fromWallet || !activeWallet?._id) {
      setError("Please select a wallet.");
      return;
    }

    if (!form.walletAddress.trim()) {
      setError("Receiving wallet address is required.");
      return;
    }

    if (!form.amount || !Number.isFinite(amount) || amount <= 0) {
      setError("Please enter a valid withdrawal amount.");
      return;
    }

    if (amount > availableBalance) {
      setError("Insufficient wallet balance.");
      return;
    }

    if (!form.pin.trim()) {
      setError("Withdrawal PIN is required.");
      return;
    }

    // The backend must validate the PIN securely.
    const data = {
      walletAddress: form.walletAddress.trim(),
      pin: form.pin,
      amount: amount,
      network: "bitcoin",
      walletId: activeWallet._id,
    };

    setTrnxFee(fee);

    dispatch(withdrawFunds(data));
  };

  // Fetch required data
  useEffect(() => {
    document.title = "CoinXtra - Withdraw";

    if (accessToken) {
      dispatch(getUser());
      dispatch(getUserWallet());
      dispatch(getBtcData());
    }
  }, [accessToken, dispatch]);

  // Set initial wallet
  useEffect(() => {
    if (wallets.length > 0 && !form.fromWallet) {
      setForm((prev) => ({
        ...prev,
        fromWallet: wallets[0]._id,
      }));
    }
  }, [userWallet, form.fromWallet]);

  // Handle Redux errors
  useEffect(() => {
    if (withdrawError) {
      setError(
        typeof withdrawError === "string"
          ? withdrawError
          : "Unable to process withdrawal. Please try again.",
      );
    }
  }, [withdrawError]);

  // Clear errors
  useEffect(() => {
    if (!error) return;

    const timeout = setTimeout(() => {
      setError("");
    }, 4000);

    return () => clearTimeout(timeout);
  }, [error]);

  // Withdrawal success
  useEffect(() => {
    if (!withdrawSuccess) return;

    const timeout = setTimeout(() => {
      dispatch(resetWithdraw());
      navigate(`/complete/${trnxFee}`);
    }, 2000);

    return () => clearTimeout(timeout);
  }, [withdrawSuccess, dispatch, navigate, trnxFee]);

  return (
    <section className="min-h-screen w-full bg-slate-50 font-[Poppins]">
      <div className="flex min-h-screen pt-[70px]">
        <Sidebar />

        <main className="w-full min-w-0 p-4 md:p-6 lg:p-8 lg:ml-[250px] xl:ml-[270px] lg:w-[calc(100%-250px)] xl:w-[calc(100%-270px)]">
          <div className="mx-auto max-w-7xl flex flex-col gap-7">
            {/* Page Header */}
            <div>
              <h1 className="text-2xl md:text-3xl font-bold text-slate-900">
                Withdraw Funds
              </h1>

              <p className="text-sm text-slate-500 mt-1">
                Transfer funds from your wallet to an external address.
              </p>
            </div>

            {/* Wallet Overview */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {/* Available Balance */}
              <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5 md:p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-slate-500 font-medium">
                      Available Balance
                    </p>

                    <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mt-3">
                      ${formattedBalance}
                    </h2>

                    <p className="text-xs text-slate-400 mt-2">
                      Available for withdrawal
                    </p>
                  </div>

                  <div className="w-14 h-14 rounded-2xl bg-green-50 flex items-center justify-center">
                    <TbPigMoney size={30} className="text-green-600" />
                  </div>
                </div>
              </div>

              {/* Linked Address */}
              <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5 md:p-6">
                <div className="flex items-center justify-between">
                  <div className="min-w-0 flex-1">
                    <p className="text-sm text-slate-500 font-medium">
                      Registered Wallet Address
                    </p>

                    <p className="text-sm font-semibold text-slate-800 mt-3 break-all">
                      {user?.bindAddress || "No linked address"}
                    </p>

                    <p className="text-xs text-slate-400 mt-2">
                      Your registered wallet address
                    </p>
                  </div>

                  <div className="w-14 h-14 rounded-2xl bg-yellow-50 flex items-center justify-center shrink-0 ml-3">
                    <IoWalletOutline size={28} className="text-yellow-600" />
                  </div>
                </div>
              </div>
            </div>

            {/* Main Content */}
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
              {/* Withdrawal Form */}
              <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5 md:p-6">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-11 h-11 rounded-xl bg-yellow-50 text-yellow-600 flex items-center justify-center">
                    <MdCurrencyBitcoin size={24} />
                  </div>

                  <div>
                    <h3 className="font-semibold text-slate-800">
                      Request Withdrawal
                    </h3>

                    <p className="text-xs text-slate-400">
                      Complete the details below.
                    </p>
                  </div>
                </div>

                <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                  {/* Select Wallet */}
                  <div className="flex flex-col gap-2">
                    <label
                      htmlFor="fromWallet"
                      className="text-sm font-medium text-slate-700"
                    >
                      Withdraw From
                    </label>

                    <select
                      id="fromWallet"
                      name="fromWallet"
                      value={form.fromWallet}
                      onChange={handleInput}
                      className="w-full rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700 outline-none transition focus:border-yellow-500 focus:ring-2 focus:ring-yellow-100"
                    >
                      <option value="">Choose wallet</option>

                      {wallets.map((wallet) => (
                        <option key={wallet._id} value={wallet._id}>
                          {wallet.coin?.symbol || wallet.coin?.name || "Wallet"}{" "}
                          - $
                          {(
                            Number(wallet.balance?.available) || 0
                          ).toLocaleString("en-US", {
                            minimumFractionDigits: 2,
                            maximumFractionDigits: 2,
                          })}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Receiving Address */}
                  <div className="flex flex-col gap-2">
                    <label
                      htmlFor="walletAddress"
                      className="text-sm font-medium text-slate-700"
                    >
                      Receiving Wallet Address
                    </label>

                    <input
                      id="walletAddress"
                      type="text"
                      name="walletAddress"
                      placeholder="Enter receiving BTC address"
                      value={form.walletAddress}
                      onChange={handleInput}
                      autoComplete="off"
                      className="w-full rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm text-slate-800 outline-none transition focus:border-yellow-500 focus:ring-2 focus:ring-yellow-100"
                    />
                  </div>

                  {/* Amount */}
                  <div className="flex flex-col gap-2">
                    <label
                      htmlFor="amount"
                      className="text-sm font-medium text-slate-700"
                    >
                      Withdrawal Amount (USD)
                    </label>

                    <div className="relative">
                      <span className="absolute left-4 top-1/2 -translate-y-1/2 font-semibold text-slate-400">
                        $
                      </span>

                      <input
                        id="amount"
                        type="number"
                        name="amount"
                        min="0.01"
                        step="0.01"
                        inputMode="decimal"
                        placeholder="0.00"
                        value={form.amount}
                        onChange={handleInput}
                        className="w-full rounded-lg border border-slate-200 bg-white py-3 pl-9 pr-4 text-sm font-medium text-slate-800 outline-none transition focus:border-yellow-500 focus:ring-2 focus:ring-yellow-100"
                      />
                    </div>

                    <p className="text-xs text-slate-400">
                      Available: ${formattedBalance}
                    </p>
                  </div>

                  {/* PIN */}
                  <div className="flex flex-col gap-2">
                    <label
                      htmlFor="pin"
                      className="flex items-center gap-2 text-sm font-medium text-slate-700"
                    >
                      <MdOutlineSecurity
                        className="text-yellow-600"
                        size={18}
                      />
                      Withdrawal PIN
                    </label>

                    <input
                      id="pin"
                      type="password"
                      name="pin"
                      placeholder="Enter your withdrawal PIN"
                      value={form.pin}
                      onChange={handleInput}
                      autoComplete="new-password"
                      className="w-full rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm text-slate-800 outline-none transition focus:border-yellow-500 focus:ring-2 focus:ring-yellow-100"
                    />
                  </div>

                  {/* Transaction Summary */}
                  <div className="rounded-xl bg-slate-50 border border-slate-100 p-4">
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-slate-500">
                        Withdrawal Fee
                      </span>

                      <span className="text-sm font-semibold text-slate-800">
                        ${fee.toFixed(2)}
                      </span>
                    </div>

                    <div className="flex items-center justify-between mt-3">
                      <span className="text-xs text-slate-500">
                        Estimated BTC Amount
                      </span>

                      <span className="text-sm font-semibold text-slate-800">
                        {formattedCoinAmount} BTC
                      </span>
                    </div>

                    <div className="flex items-center justify-between mt-3">
                      <span className="text-xs text-slate-500">
                        BTC Exchange Rate
                      </span>

                      <span className="text-xs font-medium text-slate-700">
                        {btcRate > 0
                          ? `$${btcRate.toLocaleString("en-US")}`
                          : "Loading..."}
                      </span>
                    </div>
                  </div>

                  {/* Information */}
                  <div className="flex items-start gap-2 rounded-lg bg-blue-50 p-3 text-blue-700">
                    <MdInfoOutline size={19} className="shrink-0 mt-0.5" />

                    <p className="text-xs leading-5">
                      Double-check the receiving wallet address and withdrawal
                      amount before submitting. Cryptocurrency transfers may not
                      be reversible.
                    </p>
                  </div>

                  {/* Error */}
                  {(error || withdrawError) && (
                    <div className="rounded-lg bg-red-50 border border-red-100 p-3 text-sm text-red-600">
                      {error || withdrawError}
                    </div>
                  )}

                  {/* Success */}
                  {withdrawSuccess && (
                    <div className="flex items-center gap-2 rounded-lg bg-green-50 border border-green-100 p-3 text-sm text-green-700">
                      <MdCheckCircle size={19} />
                      Withdrawal request submitted successfully!
                    </div>
                  )}

                  {/* Submit */}
                  <button
                    type="submit"
                    disabled={withdrawLoading || withdrawSuccess}
                    className="w-full rounded-xl bg-yellow-500 py-3.5 text-sm font-semibold uppercase tracking-wide text-white shadow-sm transition hover:bg-yellow-600 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {withdrawLoading
                      ? "Processing..."
                      : withdrawSuccess
                        ? "Withdrawal Submitted"
                        : "Request Withdrawal"}
                  </button>
                </form>
              </div>

              {/* Withdrawal History */}
              <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5 md:p-6 min-w-0">
                <Withrawhistory />
              </div>
            </div>
          </div>
        </main>
      </div>
    </section>
  );
};

export default Withdraw;
