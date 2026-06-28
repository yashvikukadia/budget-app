import prisma from "@/lib/prisma";
import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

export async function GET(req) {
    try {
        const session = await getServerSession(authOptions);
        if (!session) {
            return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
        }

        const userId = parseInt(session.user.id);

        // Aggregate total budget (sum of limitAmount)
        const budgetAggregate = await prisma.budget.aggregate({
            _sum: {
                limitAmount: true,
            },
            where: {
                userId,
            },
        });

        // Aggregate total expenses (sum of amount)
        const expenseAggregate = await prisma.expense.aggregate({
            _sum: {
                amount: true,
            },
            where: {
                userId,
            },
        });

        const totalBudget = budgetAggregate._sum.limitAmount || 0;
        const totalExpense = expenseAggregate._sum.amount || 0;
        const totalBalance = totalBudget - totalExpense;

        return NextResponse.json({
            totalBudget,
            totalExpense,
            totalBalance
        });
    } catch (err) {
        console.error("Dashboard Error:", err);
        return NextResponse.json({ error: err.message }, { status: 500 });
    }
}
