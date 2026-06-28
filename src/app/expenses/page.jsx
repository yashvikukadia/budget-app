"use client";

import { useEffect, useState } from "react";
import Navbar from "@/components/Navbar";
import { useSession } from "next-auth/react";

export default function ExpensesPage() {
    const { data: session } = useSession();

    const [expenses, setExpenses] = useState([]);
    const [budgets, setBudgets] = useState([]);
    const [editingId, setEditingId] = useState(null);

    const [form, setForm] = useState({
        amount: "",
        description: "",
        familyMember: "",
        budgetId: "",
        date: "",
    });

    // GET expenses
    const fetchExpenses = async () => {
        const res = await fetch("/api/expenses");
        const data = await res.json();
        
        if (Array.isArray(data)) {
            setExpenses(data);
        } else {
            console.error("Failed to load expenses:", data);
            setExpenses([]);
        }
    };

    // GET budgets (for the dropdown)
    const fetchBudgets = async () => {
        const res = await fetch("/api/budgets");
        const data = await res.json();
        
        if (Array.isArray(data)) {
            setBudgets(data);
        }
    };

    useEffect(() => {
        fetchExpenses();
        fetchBudgets();
    }, []);

    // CREATE
    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!form.budgetId) {
            alert("Please select a budget for this expense.");
            return;
        }

        await fetch("/api/expenses", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(form),
        });

        setForm({
            amount: "",
            description: "",
            familyMember: "",
            budgetId: "",
            date: "",
        });

        fetchExpenses();
    };

    // DELETE
    const handleDelete = async (id) => {
        await fetch(`/api/expenses/${id}`, {
            method: "DELETE",
        });

        fetchExpenses();
    };

    // START EDIT
    const startEdit = (expense) => {
        setEditingId(expense.id);

        setForm({
            amount: expense.amount,
            description: expense.description,
            familyMember: expense.familyMember || "",
            budgetId: expense.budgetId,
            // Format date for the input[type="date"] (YYYY-MM-DD)
            date: expense.date ? new Date(expense.date).toISOString().split('T')[0] : "",
        });
    };

    // UPDATE
    const handleUpdate = async (id) => {
        if (!form.budgetId) {
            alert("Please select a budget for this expense.");
            return;
        }

        await fetch(`/api/expenses/${id}`, {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(form),
        });

        setEditingId(null);
        setForm({
            amount: "",
            description: "",
            familyMember: "",
            budgetId: "",
            date: "",
        });

        fetchExpenses();
    };

    return (
        <div className="min-h-screen bg-gray-100 pb-10">
            <Navbar user={session?.user} />

            <div className="p-6 max-w-5xl mx-auto">
                <h1 className="text-3xl font-bold mb-6">Manage Expenses</h1>

                {/* FORM */}
                <form onSubmit={editingId ? (e) => { e.preventDefault(); handleUpdate(editingId); } : handleSubmit} className="space-y-4 bg-white p-6 shadow-md rounded-lg mb-8">
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Description *</label>
                            <input
                                required
                                placeholder="What did you buy?"
                                value={form.description}
                                onChange={(e) => setForm({ ...form, description: e.target.value })}
                                className="border border-gray-300 p-2 w-full rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Amount (₹) *</label>
                            <input
                                required
                                placeholder="e.g. 500"
                                type="number"
                                value={form.amount}
                                onChange={(e) => setForm({ ...form, amount: e.target.value })}
                                className="border border-gray-300 p-2 w-full rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Budget Category *</label>
                            <select
                                required
                                value={form.budgetId}
                                onChange={(e) => setForm({ ...form, budgetId: e.target.value })}
                                className="border border-gray-300 p-2 w-full rounded bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                            >
                                <option value="" disabled>Select a budget</option>
                                {budgets.map((b) => (
                                    <option key={b.id} value={b.id}>
                                        {b.category} ({b.month} {b.year})
                                    </option>
                                ))}
                            </select>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Date</label>
                            <input
                                type="date"
                                value={form.date}
                                onChange={(e) => setForm({ ...form, date: e.target.value })}
                                className="border border-gray-300 p-2 w-full rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                        </div>

                        <div className="md:col-span-2">
                            <label className="block text-sm font-medium text-gray-700 mb-1">Family Member (Optional)</label>
                            <input
                                placeholder="Who made this expense?"
                                value={form.familyMember}
                                onChange={(e) => setForm({ ...form, familyMember: e.target.value })}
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
                                    Update Expense
                                </button>
                                <button
                                    type="button"
                                    onClick={() => {
                                        setEditingId(null);
                                        setForm({ amount: "", description: "", familyMember: "", budgetId: "", date: "" });
                                    }}
                                    className="bg-gray-500 hover:bg-gray-600 text-white font-medium px-4 py-2 rounded transition"
                                >
                                    Cancel
                                </button>
                            </div>
                        ) : (
                            <button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white font-medium px-4 py-2 rounded transition">
                                Create Expense
                            </button>
                        )}
                    </div>
                </form>

                {/* LIST */}
                <h2 className="text-xl font-bold mb-4">Your Expenses</h2>
                {expenses.length === 0 ? (
                    <p className="text-gray-500 bg-white p-6 rounded-lg shadow-sm text-center">No expenses found. Add one above!</p>
                ) : (
                    <div className="space-y-4">
                        {expenses.map((expense) => (
                            <div key={expense.id} className="bg-white border-l-4 border-blue-500 p-4 rounded-lg shadow-sm flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
                                
                                {/* INFO */}
                                <div>
                                    <div className="flex items-center gap-2 mb-1">
                                        <h3 className="font-bold text-lg text-gray-800">{expense.description}</h3>
                                        <span className="bg-gray-100 text-gray-600 text-xs px-2 py-1 rounded-full border border-gray-200">
                                            {expense.budget?.category || "Unknown Budget"}
                                        </span>
                                    </div>
                                    
                                    <p className="text-2xl font-bold text-red-600 my-2">₹{expense.amount}</p>
                                    
                                    <div className="flex gap-4 text-sm text-gray-500 mt-2">
                                        <p>📅 {new Date(expense.date).toLocaleDateString()}</p>
                                        {expense.familyMember && (
                                            <p>👤 {expense.familyMember}</p>
                                        )}
                                    </div>
                                </div>

                                {/* ACTIONS */}
                                <div className="flex gap-2 shrink-0">
                                    <button
                                        onClick={() => startEdit(expense)}
                                        className="bg-yellow-100 hover:bg-yellow-200 text-yellow-800 border border-yellow-300 font-medium px-4 py-2 rounded transition"
                                    >
                                        Edit
                                    </button>
                                    <button
                                        onClick={() => handleDelete(expense.id)}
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
