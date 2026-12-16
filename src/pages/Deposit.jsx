import React, { useEffect, useState } from "react";
import { Deposithistory, Sidebar } from "../components";

import { TbPigMoney } from "react-icons/tb";
import { IoWalletOutline } from "react-icons/io5";
import {
  MdContentCopy,
  MdCheckCircle,
  MdInfoOutline,
  MdCurrencyBitcoin,
} from "react-icons/md";

import { getAccessToken } from "../utils/utils";
import { useDispatch, useSelector } from "react-redux";

import { getUser } from "../features/userSlice";
import { getUserWallet } from "../features/walletSlice";
import { getBtcData } from "../features/coinSlice";
import { depositFunds, resetDeposit } from "../features/trnxSlice";

const Deposit = () => {
  const dispatch = useDispatch();
  const accessToken = getAccessToken();

  const { user } = useSelector((state) => state.user);
  const { userWallet } = useSelector((state) => state.wallet);
  const { btcData } = useSelector((state) => state.coin);

  const { depositLoading, depositError, depositSuccess } = useSelector(
    (state) => state.trnx,
  );

  const [activeWallet, setActiveWallet] = useState({});
  const [error, setError] = useState("");
  const [form, setForm] = useState({ amount: "" });
  const [copy, setCopy] = useState(false);

  const btcRate = Number(btcData?.bitcoin?.usd);
  const amount = Number(form.amount);

  const coinAmount = amount > 0 && btcRate > 0 ? amount / btcRate : 0;

  const availableBalance = Number(activeWallet?.balance?.available) || 0;

  const formattedBalance = new Intl.NumberFormat("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(availableBalance);

  const formattedCoinAmount = coinAmount.toFixed(8);

  const depositAddress = activeWallet?.coin?.depositAddress || "";

  const handleInput = (e) => {
    const { name, value } = e.target;

    setError("");

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const copyToClipboard = async () => {
    if (!depositAddress) {
      setError("No deposit address available. Please contact support.");
      return;
    }

    try {
      await navigator.clipboard.writeText(depositAddress);
      setCopy(true);
    } catch (err) {
      console.error("Failed to copy:", err);
      setError("Unable to copy address. Please copy it manually.");
    }
  };

  const handleDeposit = (e) => {
    e.preventDefault();

    if (depositLoading) return;

    setError("");

    if (!form.amount || !Number.isFinite(amount) || amount <= 0) {
      setError("Please enter a valid deposit amount.");
      return;
    }

    if (!activeWallet?._id) {
      setError("No active wallet found. Please contact support.");
      return;
    }

    dispatch(
      depositFunds({
        amount: amount,
        walletId: activeWallet._id,
      }),
    );
  };

  // Select active wallet
  useEffect(() => {
    if (userWallet && userWallet.length > 0) {
      setActiveWallet(userWallet[0]);
    }
  }, [userWallet]);

  // Fetch required data
  useEffect(() => {
    document.title = "CoinXtra - Deposit";

    if (accessToken) {
      dispatch(getUser());
      dispatch(getUserWallet());
      dispatch(getBtcData());
    }
  }, [accessToken, dispatch]);

  // Copy feedback
  useEffect(() => {
    if (!copy) return;

    const timeout = setTimeout(() => {
      setCopy(false);
    }, 2500);

    return () => clearTimeout(timeout);
  }, [copy]);

  // Error feedback
  useEffect(() => {
    if (!error) return;

    const timeout = setTimeout(() => {
      setError("");
    }, 4000);

    return () => clearTimeout(timeout);
  }, [error]);

  // Deposit success
  useEffect(() => {
    if (!depositSuccess) return;

    const timeout = setTimeout(() => {
      dispatch(resetDeposit());
      dispatch(getUserWallet());
    }, 3000);

    return () => clearTimeout(timeout);
  }, [depositSuccess, dispatch]);

  return (
    <section className="min-h-screen w-full bg-slate-50 font-[Poppins]">
      <div className="flex min-h-screen pt-[70px]">
        <Sidebar />

        <main className="w-full min-w-0 p-4 md:p-6 lg:p-8 lg:ml-[250px] xl:ml-[270px] lg:w-[calc(100%-250px)] xl:w-[calc(100%-270px)]">
          <div className="mx-auto max-w-7xl flex flex-col gap-7">
            {/* Page Header */}
            <div>
              <h1 className="text-2xl md:text-3xl font-bold text-slate-900">
                Deposit Funds
              </h1>

              <p className="text-sm text-slate-500 mt-1">
                Fund your wallet and manage your deposit transactions.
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
                      Current wallet balance
                    </p>
                  </div>

                  <div className="w-14 h-14 rounded-2xl bg-green-50 flex items-center justify-center">
                    <TbPigMoney className="text-green-600" size={30} />
                  </div>
                </div>
              </div>

              {/* Linked Wallet */}
              <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5 md:p-6">
                <div className="flex items-center justify-between">
                  <div className="min-w-0 flex-1">
                    <p className="text-sm text-slate-500 font-medium">
                      Linked Deposit Address
                    </p>

                    <div className="mt-3">
                      <p className="text-sm font-semibold text-slate-800 break-all">
                        {depositAddress || "No address available"}
                      </p>
                    </div>

                    <p className="text-xs text-slate-400 mt-2">
                      Your wallet deposit address
                    </p>
                  </div>

                  <div className="w-14 h-14 rounded-2xl bg-yellow-50 flex items-center justify-center shrink-0 ml-3">
                    <IoWalletOutline className="text-yellow-600" size={28} />
                  </div>
                </div>
              </div>
            </div>

            {/* Deposit Section */}
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
              {/* Deposit Form */}
              <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5 md:p-6">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-11 h-11 rounded-xl bg-yellow-50 text-yellow-600 flex items-center justify-center">
                    <MdCurrencyBitcoin size={24} />
                  </div>

                  <div>
                    <h3 className="font-semibold text-slate-800">
                      Make a Deposit
                    </h3>

                    <p className="text-xs text-slate-400">
                      Enter the amount you want to deposit.
                    </p>
                  </div>
                </div>

                <form onSubmit={handleDeposit} className="flex flex-col gap-5">
                  {/* Deposit Address */}
                  <div className="flex flex-col gap-2">
                    <label className="text-sm font-medium text-slate-700">
                      Deposit Address
                    </label>

                    <div className="flex items-center gap-2">
                      <input
                        type="text"
                        value={depositAddress}
                        readOnly
                        placeholder="No deposit address available"
                        className="w-full min-w-0 rounded-lg border border-slate-200 bg-slate-50 px-3 py-3 text-xs text-slate-600 outline-none"
                      />

                      <button
                        type="button"
                        onClick={copyToClipboard}
                        disabled={!depositAddress}
                        className="flex items-center justify-center gap-1 rounded-lg bg-slate-800 px-4 py-3 text-xs font-semibold text-white transition hover:bg-slate-700 disabled:opacity-50"
                      >
                        {copy ? (
                          <>
                            <MdCheckCircle size={17} />
                            Copied
                          </>
                        ) : (
                          <>
                            <MdContentCopy size={16} />
                            Copy
                          </>
                        )}
                      </button>
                    </div>
                  </div>

                  {/* Amount */}
                  <div className="flex flex-col gap-2">
                    <label
                      htmlFor="amount"
                      className="text-sm font-medium text-slate-700"
                    >
                      Deposit Amount (USD)
                    </label>

                    <div className="relative">
                      <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-semibold">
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
                  </div>

                  {/* Conversion */}
                  <div className="rounded-xl bg-slate-50 border border-slate-100 p-4">
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-slate-500">
                        Estimated BTC Amount
                      </span>

                      <span className="text-sm font-bold text-slate-800">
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
                      Please ensure you send your funds to the correct deposit
                      address. Verify the amount before proceeding.
                    </p>
                  </div>

                  {/* Error */}
                  {(error || depositError) && (
                    <div className="rounded-lg bg-red-50 border border-red-100 p-3 text-sm text-red-600">
                      {error || depositError}
                    </div>
                  )}

                  {/* Success */}
                  {depositSuccess && (
                    <div className="flex items-center gap-2 rounded-lg bg-green-50 border border-green-100 p-3 text-sm text-green-700">
                      <MdCheckCircle size={19} />
                      Deposit request submitted successfully!
                    </div>
                  )}

                  {/* Submit */}
                  <button
                    type="submit"
                    disabled={depositLoading || depositSuccess}
                    className="w-full rounded-xl bg-yellow-500 py-3.5 text-sm font-semibold uppercase tracking-wide text-white shadow-sm transition hover:bg-yellow-600 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {depositLoading
                      ? "Processing..."
                      : depositSuccess
                        ? "Deposit Submitted"
                        : "Submit Deposit"}
                  </button>
                </form>
              </div>

              {/* Deposit History */}
              <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5 md:p-6 min-w-0">
                <Deposithistory />
              </div>
            </div>
          </div>
        </main>
      </div>
    </section>
  );
};

export default Deposit;
