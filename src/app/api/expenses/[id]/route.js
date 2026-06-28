import prisma from "@/lib/prisma";
import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

export async function PATCH(req, { params }) {
    try {
        const session = await getServerSession(authOptions);
        if (!session) {
            return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
        }

        const { id: rawId } = await params;
        const id = parseInt(rawId);
        const body = await req.json();

        const expense = await prisma.expense.findUnique({ where: { id } });

        if (!expense || expense.userId !== parseInt(session.user.id)) {
            return NextResponse.json({ message: "Not found or unauthorized" }, { status: 403 });
        }

        const updatedExpense = await prisma.expense.update({
            where: { id },
            data: {
                amount: Number(body.amount),
                description: body.description,
                familyMember: body.familyMember || null,
                budgetId: parseInt(body.budgetId),
                date: body.date ? new Date(body.date) : expense.date,
            },
        });

        return NextResponse.json(updatedExpense);
    } catch (err) {
        console.error("Error updating expense:", err);
        return NextResponse.json({ error: err.message }, { status: 500 });
    }
}

export async function DELETE(req, { params }) {
    try {
        const session = await getServerSession(authOptions);
        if (!session) {
            return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
        }

        const { id: rawId } = await params;
        const id = parseInt(rawId);

        const expense = await prisma.expense.findUnique({ where: { id } });

        if (!expense || expense.userId !== parseInt(session.user.id)) {
            return NextResponse.json({ message: "Not found or unauthorized" }, { status: 403 });
        }

        await prisma.expense.delete({
            where: { id },
        });

        return NextResponse.json({ message: "Expense deleted" });
    } catch (err) {
        console.error("Error deleting expense:", err);
        return NextResponse.json({ error: err.message }, { status: 500 });
    }
}
