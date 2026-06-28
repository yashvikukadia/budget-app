"use client";

import { useSession } from "next-auth/react";
import Navbar from "@/components/Navbar";
import { useEffect, useState } from "react";

export default function Dashboard() {
  const { data: session, status } = useSession();
  const [data, setData] = useState({
    totalBudget: 0,
    totalExpense: 0,
    totalBalance: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (status === "authenticated") {
      fetch("/api/dashboard")
        .then((res) => res.json())
        .then((json) => {
          if (!json.error) {
            setData(json);
          }
        })
        .catch((err) => console.error(err))
        .finally(() => setLoading(false));
    }
  }, [status]);

  if (status === "loading") {
    return <h1 className="p-6 text-center text-gray-500">Authenticating...</h1>;
  }

  if (!session) {
    return <h1 className="p-6 text-center text-red-500">You are not logged in</h1>;
  }

  return (
    <div className="min-h-screen bg-gray-100 pb-10">

      {/* Navbar */}
      <Navbar user={session.user} />

      {/* Main Content */}
      <div className="p-6 max-w-5xl mx-auto">

        {/* Welcome Section */}
        <div className="mb-8 bg-white p-6 rounded-lg shadow-sm">
          <h1 className="text-3xl font-bold text-gray-800">
            Welcome back, {session.user.name} 👋
          </h1>
          <p className="text-gray-500 mt-1">
            {session.user.email}
          </p>
        </div>

        {/* Summary Cards */}
        {loading ? (
          <div className="text-center p-10 text-gray-500">
            <p className="text-lg">Loading your dashboard data...</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

            <div className="bg-white shadow-md rounded-lg p-6 border-l-4 border-blue-500">
              <h2 className="text-gray-500 font-semibold mb-2">Total Budget (Income)</h2>
              <p className="text-3xl font-bold text-gray-800">₹{data.totalBudget.toLocaleString()}</p>
            </div>

            <div className="bg-white shadow-md rounded-lg p-6 border-l-4 border-red-500">
              <h2 className="text-gray-500 font-semibold mb-2">Total Expenses</h2>
              <p className="text-3xl font-bold text-red-600">₹{data.totalExpense.toLocaleString()}</p>
            </div>

            <div className="bg-white shadow-md rounded-lg p-6 border-l-4 border-green-500">
              <h2 className="text-gray-500 font-semibold mb-2">Remaining Balance</h2>
              <p className={`text-3xl font-bold ${data.totalBalance < 0 ? 'text-red-600' : 'text-green-600'}`}>
                ₹{data.totalBalance.toLocaleString()}
              </p>
            </div>

          </div>
        )}

      </div>

    </div>
  );
}