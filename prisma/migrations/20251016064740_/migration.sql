/*
  Warnings:

  - You are about to drop the column `due_date` on the `users` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "tasks" ADD COLUMN     "due_date" TIMESTAMP(3);

-- AlterTable
ALTER TABLE "users" DROP COLUMN "due_date";
