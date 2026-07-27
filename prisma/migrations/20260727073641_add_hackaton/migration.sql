-- CreateEnum
CREATE TYPE "HackakonStatus" AS ENUM ('OPEN', 'CLOSED');

-- CreateTable
CREATE TABLE "Hackaton" (
    "id" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "status" "HackakonStatus" NOT NULL DEFAULT 'OPEN',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Hackaton_pkey" PRIMARY KEY ("id")
);
