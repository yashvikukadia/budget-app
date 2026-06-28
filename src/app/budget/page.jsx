"use client";

import { useEffect, useState } from "react";
import Navbar from "@/components/Navbar";
import { useSession } from "next-auth/react";

export default function BudgetsPage() {
    const { data: session } = useSession();

    const [budgets, setBudgets] = useState([]);

    const [editingId, setEditingId] = useState(null);

    const [form, setForm] = useState({
        category: "",
        limitAmount: "",
        month: "",
        year: "",
    });

    // GET
    const fetchBudgets = async () => {
        const res = await fetch("/api/budgets");
        const data = await res.json();
        
        if (Array.isArray(data)) {
            setBudgets(data);
        } else {
            console.error("Failed to fetch budgets:", data);
            setBudgets([]);
        }
    };

    useEffect(() => {
        fetchBudgets();
    }, []);

    // CREATE
    const handleSubmit = async (e) => {
        e.preventDefault();

        await fetch("/api/budgets", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(form),
        });

        setForm({
            category: "",
            limitAmount: "",
            month: "",
            year: "",
        });

        fetchBudgets();
    };

    // DELETE
    const handleDelete = async (id) => {
        await fetch(`/api/budgets/${id}`, {
            method: "DELETE",
        });

        fetchBudgets();
    };

    // START EDIT
    const startEdit = (budget) => {
        setEditingId(budget.id);

        setForm({
            category: budget.category,
            limitAmount: budget.limitAmount,
            month: budget.month,
            year: budget.year,
        });
    };

    // UPDATE
    const handleUpdate = async (id) => {
        await fetch(`/api/budgets/${id}`, {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(form),
        });

        setEditingId(null);

        setForm({
            category: "",
            limitAmount: "",
            month: "",
            year: "",
        });

        fetchBudgets();
    };

    return (
        <div className="min-h-screen bg-gray-100 pb-10">
            <Navbar user={session?.user} />

            <div className="p-6 max-w-5xl mx-auto">
                <h1 className="text-3xl font-bold mb-6">Manage Budgets</h1>

                {/* FORM */}
                <form onSubmit={editingId ? (e) => { e.preventDefault(); handleUpdate(editingId); } : handleSubmit} className="space-y-4 bg-white p-6 shadow-md rounded-lg mb-8">
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Category *</label>
                            <input
                                required
                                placeholder="e.g. Groceries"
                                value={form.category}
                                onChange={(e) => setForm({ ...form, category: e.target.value })}
                                className="border border-gray-300 p-2 w-full rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Limit Amount (₹) *</label>
                            <input
                                required
                                placeholder="e.g. 5000"
                                type="number"
                                value={form.limitAmount}
                                onChange={(e) => setForm({ ...form, limitAmount: e.target.value })}
                                className="border border-gray-300 p-2 w-full rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Month *</label>
                            <input
                                required
                                placeholder="e.g. January"
                                value={form.month}
                                onChange={(e) => setForm({ ...form, month: e.target.value })}
                                className="border border-gray-300 p-2 w-full rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Year *</label>
                            <input
                                required
                                placeholder="e.g. 2026"
                                type="number"
                                value={form.year}
                                onChange={(e) => setForm({ ...form, year: e.target.value })}
                                className="border border-gray-300 p-2 w-full rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                        </div>
                    </div>

                    <div className="pt-2">
                        {editingId ? (
                            <div className="flex gap-2">
                                <button
                                    type="submit"
                                    className="bg-green-600 hover:bg-green-700 text-white font-medium px-4 py-2 rounded transition"
                                >
                                    Update Budget
                                </button>
                                <button
                                    type="button"
                                    onClick={() => {
                                        setEditingId(null);
                                        setForm({ category: "", limitAmount: "", month: "", year: "" });
                                    }}
                                    className="bg-gray-500 hover:bg-gray-600 text-white font-medium px-4 py-2 rounded transition"
                                >
                                    Cancel
                                </button>
                            </div>
                        ) : (
                            <button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white font-medium px-4 py-2 rounded transition">
                                Create Budget
                            </button>
                        )}
                    </div>
                </form>

                {/* LIST */}
                <h2 className="text-xl font-bold mb-4">Your Budgets</h2>
                {budgets.length === 0 ? (
                    <p className="text-gray-500 bg-white p-6 rounded-lg shadow-sm text-center">No budgets found. Add one above!</p>
                ) : (
                    <div className="space-y-4">
                        {budgets.map((b) => (
                            <div key={b.id} className="bg-white border-l-4 border-blue-500 p-4 rounded-lg shadow-sm flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
                                
                                {/* INFO */}
                                <div>
                                    <div className="flex items-center gap-2 mb-1">
                                        <h3 className="font-bold text-lg text-gray-800">{b.category}</h3>
                                        <span className="bg-gray-100 text-gray-600 text-xs px-2 py-1 rounded-full border border-gray-200">
                                            {b.month} {b.year}
                                        </span>
                                    </div>
                                    
                                    <p className="text-2xl font-bold text-gray-800 my-2">₹{b.limitAmount}</p>
                                </div>

                                {/* ACTIONS */}
                                <div className="flex gap-2 shrink-0">
                                    <button
                                        onClick={() => startEdit(b)}
                                        className="bg-yellow-100 hover:bg-yellow-200 text-yellow-800 border border-yellow-300 font-medium px-4 py-2 rounded transition"
                                    >
                                        Edit
                                    </button>
                                    <button
                                        onClick={() => handleDelete(b.id)}
                                        className="bg-red-100 hover:bg-red-200 text-red-800 border border-red-300 font-medium px-4 py-2 rounded transition"
                                    >
                                        Delete
                                    </button>
                                </div>

                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}