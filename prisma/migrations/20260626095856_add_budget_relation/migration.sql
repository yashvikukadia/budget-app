/*
  Warnings:

  - You are about to drop the column `limit_amount` on the `Budget` table. All the data in the column will be lost.
  - You are about to drop the column `category` on the `Expense` table. All the data in the column will be lost.
  - You are about to drop the column `family_member` on the `Expense` table. All the data in the column will be lost.
  - Added the required column `limitAmount` to the `Budget` table without a default value. This is not possible if the table is not empty.
  - Added the required column `budgetId` to the `Expense` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Budget" DROP COLUMN "limit_amount",
ADD COLUMN     "limitAmount" DOUBLE PRECISION NOT NULL;

-- AlterTable
ALTER TABLE "Expense" DROP COLUMN "category",
DROP COLUMN "family_member",
ADD COLUMN     "budgetId" INTEGER NOT NULL,
ADD COLUMN     "familyMember" TEXT;

-- AddForeignKey
ALTER TABLE "Expense" ADD CONSTRAINT "Expense_budgetId_fkey" FOREIGN KEY ("budgetId") REFERENCES "Budget"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
