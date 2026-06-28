"use client";

import Link from "next/link";
import { signOut } from "next-auth/react";

export default function Navbar({ user }) {
    return (
        <nav className="flex justify-between items-center bg-blue-600 text-white px-6 py-4">

            {/* Left side - Navigation links */}
            <div className="flex gap-6 items-center">

                <h1 className="font-bold text-lg">
                    Budget App
                </h1>

                <Link href="/dashboard" className="hover:underline">
                    Dashboard
                </Link>

                <Link href="/budget" className="hover:underline">
                    Budgets
                </Link>

                <Link href="/expenses" className="hover:underline">
                    Expenses
                </Link>

            </div>

            {/* Right side - User + Logout or Login + Register */}
            <div className="flex items-center gap-4">
                {user ? (
                    <>
                        <span className="hidden md:block">
                            {user?.name}
                        </span>

                        <button
                            onClick={() => signOut({ callbackUrl: "/login" })}
                            className="bg-red-500 hover:bg-red-600 transition px-3 py-1 rounded shadow-sm"
                        >
                            Logout
                        </button>
                    </>
                ) : (
                    <>
                        <Link href="/login" className="hover:underline font-medium">
                            Login
                        </Link>
                        <Link href="/register" className="bg-green-500 hover:bg-green-600 text-white transition px-4 py-1.5 rounded shadow-sm font-medium">
                            Register
                        </Link>
                    </>
                )}
            </div>

        </nav>
    );
}