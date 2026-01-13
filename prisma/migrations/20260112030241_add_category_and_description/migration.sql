-- AlterTable
ALTER TABLE "Product" ADD COLUMN     "category" TEXT,
ALTER COLUMN "description" DROP NOT NULL,
ALTER COLUMN "stock" SET DEFAULT 0;
