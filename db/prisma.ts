import { PrismaClient as RealPrismaClient } from "@prisma/client";
import { mockPrisma, type MockPrismaClient } from "@/lib/prisma-mock"; // Adjust the import path as needed

// Determine if we should use mock (no DATABASE_URL or explicit flag)
const USE_MOCK =
  !process.env.DATABASE_URL || process.env.USE_MOCK_PRISMA === "true";

// Type union for our prisma instance
type PrismaClientType = RealPrismaClient | MockPrismaClient;

const globalForPrisma = global as unknown as {
  prisma: PrismaClientType | undefined;
};

// Create the appropriate client
let prismaInstance: PrismaClientType;

if (USE_MOCK) {
  console.log("⚠️ [Prisma] Using MOCK client (no database connection)");
  prismaInstance = mockPrisma as unknown as PrismaClientType;
} else {
  if (globalForPrisma.prisma) {
    prismaInstance = globalForPrisma.prisma;
  } else {
    prismaInstance = new RealPrismaClient({
      log:
        process.env.NODE_ENV === "development"
          ? ["query", "error", "warn"]
          : ["error"],
    });

    if (process.env.NODE_ENV !== "production") {
      globalForPrisma.prisma = prismaInstance;
    }
  }
  console.log("✅ [Prisma] Using REAL client");
}

export const prisma = prismaInstance;
export default prisma;

// Optional: Export a helper to check if we're using mock
export const isUsingMock = USE_MOCK;
