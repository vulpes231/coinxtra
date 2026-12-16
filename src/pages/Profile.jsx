import React, { useEffect, useState } from "react";
import { Changepass, Editmodal, Sidebar, Topup } from "../components";
import { useDispatch, useSelector } from "react-redux";
import { getAccessToken } from "../utils/utils";
import { getUser } from "../features/userSlice";
import { userProfile } from "../assets";

import {
  MdEditDocument,
  MdLocationOn,
  MdMail,
  MdPhone,
  MdVerifiedUser,
  MdPerson,
} from "react-icons/md";

import { FaUserEdit } from "react-icons/fa";

const styler = {
  card: "bg-white rounded-2xl border border-slate-100 shadow-sm p-5 md:p-6 w-full",
  heading: "flex items-center gap-2 text-base font-semibold text-slate-800",
  icon: "flex items-center justify-center w-10 h-10 rounded-xl bg-yellow-50 text-yellow-600",
};

const Profile = () => {
  const dispatch = useDispatch();
  const accessToken = getAccessToken();

  const { user } = useSelector((state) => state.user);

  const [editModal, setEditModal] = useState(false);

  const handleEditModal = () => setEditModal(true);
  const closeEditModal = () => setEditModal(false);

  useEffect(() => {
    if (accessToken) {
      dispatch(getUser());
    }
  }, [dispatch, accessToken]);

  useEffect(() => {
    document.title = "CoinXtra - Profile";
  }, []);

  const fullName = `${user?.firstName || ""} ${user?.lastName || ""}`.trim();

  const address = [
    user?.address?.street,
    user?.address?.city,
    user?.address?.state,
    user?.address?.country,
  ]
    .filter(Boolean)
    .join(", ");

  return (
    <section className="min-h-screen w-full bg-slate-50 font-[Poppins]">
      <div className="flex min-h-screen pt-[66px]">
        <Sidebar />

        <main className="flex-1 min-w-0 w-full p-4 md:p-6 lg:p-8 lg:ml-[250px] xl:ml-[270px] lg:w-[calc(100%-250px)] xl:w-[calc(100%-270px)]">
          <div className="mx-auto max-w-7xl flex flex-col gap-7">
            {/* Page Header */}
            <div>
              <h1 className="text-2xl md:text-3xl font-bold text-slate-900">
                My Profile
              </h1>
              <p className="text-sm text-slate-500 mt-1">
                Manage your personal information and account settings.
              </p>
            </div>

            {/* Profile Overview */}
            <div className={`${styler.card} overflow-hidden`}>
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div className="flex flex-col sm:flex-row sm:items-center gap-5">
                  {/* Avatar */}
                  <div className="relative w-fit">
                    <div className="w-24 h-24 rounded-2xl bg-yellow-50 border border-yellow-100 flex items-center justify-center overflow-hidden">
                      <img
                        src={userProfile}
                        alt="User profile"
                        className="w-full h-full object-cover"
                      />
                    </div>

                    <span className="absolute -bottom-2 -right-2 bg-white rounded-full p-1 shadow">
                      <MdVerifiedUser className="text-green-500" size={20} />
                    </span>
                  </div>

                  {/* User Details */}
                  <div className="flex flex-col gap-2">
                    <div>
                      <h2 className="text-xl font-bold capitalize text-slate-900">
                        {fullName || "Loading profile..."}
                      </h2>

                      <p className="text-xs text-slate-400 mt-1">
                        Account Profile
                      </p>
                    </div>

                    <div className="flex flex-col gap-2">
                      <span className="flex items-center gap-2 text-sm text-slate-500">
                        <MdMail className="text-yellow-600" size={18} />
                        {user?.email || "No email provided"}
                      </span>

                      <span className="flex items-center gap-2 text-sm text-slate-500">
                        <MdPhone className="text-yellow-600" size={18} />
                        {user?.phone || "No phone number provided"}
                      </span>

                      {address && (
                        <span className="flex items-center gap-2 text-sm text-slate-500">
                          <MdLocationOn
                            className="text-yellow-600 shrink-0"
                            size={18}
                          />
                          {address}
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Edit Button */}
                <button
                  onClick={handleEditModal}
                  className="flex items-center justify-center gap-2 bg-yellow-500 hover:bg-yellow-600 text-white px-5 py-3 rounded-xl text-sm font-semibold transition shadow-sm w-full md:w-auto"
                >
                  <FaUserEdit size={17} />
                  Edit Profile
                </button>
              </div>
            </div>

            {/* Account Settings */}
            <div>
              <div className="mb-4">
                <h2 className="text-lg font-bold text-slate-800">
                  Account Settings
                </h2>
                <p className="text-sm text-slate-500 mt-1">
                  Manage your account security and wallet.
                </p>
              </div>

              <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
                {/* Change Password */}
                <div className={styler.card}>
                  <div className="flex items-center gap-3 mb-6">
                    <div className={styler.icon}>
                      <MdEditDocument size={21} />
                    </div>

                    <div>
                      <h3 className="font-semibold text-slate-800">
                        Security Settings
                      </h3>
                      <p className="text-xs text-slate-400">
                        Update your account password
                      </p>
                    </div>
                  </div>

                  <Changepass />
                </div>

                {/* Top Up */}
                <div className={styler.card}>
                  <div className="flex items-center gap-3 mb-6">
                    <div className={styler.icon}>
                      <MdLocationOn size={21} />
                    </div>

                    <div>
                      <h3 className="font-semibold text-slate-800">
                        Wallet Funding
                      </h3>
                      <p className="text-xs text-slate-400">
                        Add funds to your wallet
                      </p>
                    </div>
                  </div>

                  <Topup user={user} />
                </div>
              </div>
            </div>
          </div>
        </main>

        {/* Edit Profile Modal */}
        {editModal && <Editmodal close={closeEditModal} user={user} />}
      </div>
    </section>
  );
};

export default Profile;
