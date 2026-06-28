import prisma from "@/lib/prisma";
import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth"; // if you have it

// CREATE BUDGET
export async function POST(req) {
    try {
        const session = await getServerSession(authOptions);

        if (!session) {
            return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
        }

        const body = await req.json();

        const { category, limitAmount, month, year } = body;

        const budget = await prisma.budget.create({
            data: {
                category,
                limitAmount: Number(limitAmount),
                month,
                year: Number(year),
                userId: parseInt(session.user.id), // IMPORTANT
            },
        });

        return NextResponse.json(budget);
    } catch (err) {
        return NextResponse.json({ error: err.message }, { status: 500 });
    }
}

// GET ALL BUDGETS
export async function GET(req) {
    try {
        const session = await getServerSession(authOptions);

        if (!session) {
            return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
        }

        const budgets = await prisma.budget.findMany({
            where: {
                userId: parseInt(session.user.id),
            },
            orderBy: {
                id: "desc",
            },
        });

        return NextResponse.json(budgets);
    } catch (err) {
        return NextResponse.json({ error: err.message }, { status: 500 });
    }
}