import React, { useEffect } from "react";
import { Dashcontent, Sidebar } from "../components";
import { getAccessToken } from "../utils/utils";
import { useDispatch, useSelector } from "react-redux";
import { getUser } from "../features/userSlice";

const Dashboard = () => {
  const dispatch = useDispatch();
  const accessToken = getAccessToken();

  const { user } = useSelector((state) => state.user);

  useEffect(() => {
    if (accessToken) {
      dispatch(getUser());
    }
  }, [accessToken]);

  useEffect(() => {
    document.title = "CoinXtra - Dashboard";
  });

  return (
    <section className="min-h-screen bg-slate-100 w-full mb-10 ">
      <div className="flex min-h-full mt-[66px]">
        <Sidebar />

        <main className="flex-1 min-w-0 w-full p-4 md:p-6 lg:p-8 lg:ml-[250px] xl:ml-[270px] lg:w-[calc(100%-250px)] xl:w-[calc(100%-270px)]">
          <Dashcontent user={user} />
        </main>
      </div>
    </section>
  );
};

export default Dashboard;
