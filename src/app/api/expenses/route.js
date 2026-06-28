import prisma from "@/lib/prisma";
import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

export async function POST(req) {
    try {
        const session = await getServerSession(authOptions);
        if (!session) {
            return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
        }

        const body = await req.json();
        const { amount, description, familyMember, budgetId, date } = body;

        const expense = await prisma.expense.create({
            data: {
                amount: Number(amount),
                description,
                familyMember: familyMember || null,
                budgetId: parseInt(budgetId),
                date: date ? new Date(date) : new Date(),
                userId: parseInt(session.user.id),
            },
        });

        return NextResponse.json(expense, { status: 201 });
    } catch (err) {
        console.error("Error creating expense:", err);
        return NextResponse.json({ error: err.message }, { status: 500 });
    }
}

export async function GET(req) {
    try {
        const session = await getServerSession(authOptions);
        if (!session) {
            return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
        }

        const expenses = await prisma.expense.findMany({
            where: {
                userId: parseInt(session.user.id),
            },
            include: {
                budget: true, // Includes the related budget data (e.g., category)
            },
            orderBy: {
                date: "desc",
            },
        });

        return NextResponse.json(expenses);
    } catch (err) {
        console.error("Error fetching expenses:", err);
        return NextResponse.json({ error: err.message }, { status: 500 });
    }
}
