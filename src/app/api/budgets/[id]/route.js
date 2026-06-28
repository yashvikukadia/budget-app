import prisma from "@/lib/prisma";
import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

// UPDATE BUDGET
export async function PATCH(req, { params }) {
    try {
        const session = await getServerSession(authOptions);

        if (!session) {
            return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
        }

        const { id: rawId } = await params;
        const id = parseInt(rawId);
        const body = await req.json();

        const budget = await prisma.budget.findUnique({ where: { id } });

        if (!budget || budget.userId !== parseInt(session.user.id)) {
            return NextResponse.json({ message: "Not found or unauthorized" }, { status: 403 });
        }

        const updatedBudget = await prisma.budget.update({
            where: {
                id,
            },
            data: {
                category: body.category,
                limitAmount: Number(body.limitAmount),
                month: body.month,
                year: Number(body.year),
            },
        });

        return NextResponse.json(updatedBudget);
    } catch (err) {
        return NextResponse.json({ error: err.message }, { status: 500 });
    }
}

// DELETE BUDGET
export async function DELETE(req, { params }) {
    try {
        const session = await getServerSession(authOptions);

        if (!session) {
            return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
        }

        const { id: rawId } = await params;
        const id = parseInt(rawId);

        const budget = await prisma.budget.findUnique({ where: { id } });

        if (!budget || budget.userId !== parseInt(session.user.id)) {
            return NextResponse.json({ message: "Not found or unauthorized" }, { status: 403 });
        }

        await prisma.budget.delete({
            where: {
                id,
            },
        });

        return NextResponse.json({ message: "Budget deleted" });
    } catch (err) {
        return NextResponse.json({ error: err.message }, { status: 500 });
    }
}