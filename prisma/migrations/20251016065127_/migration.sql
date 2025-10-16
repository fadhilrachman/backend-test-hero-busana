-- AlterEnum
ALTER TYPE "ActivityAction" ADD VALUE 'create';

-- AlterTable
ALTER TABLE "task_logs" ALTER COLUMN "action_date" SET DEFAULT CURRENT_TIMESTAMP;
