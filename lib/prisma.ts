import { PrismaClient as RealPrismaClient } from "@prisma/client";
import { mockPrisma, type MockPrismaClient } from "./prisma-mock";

// Determine if we should use mock
const USE_MOCK =
  !process.env.DATABASE_URL || process.env.USE_MOCK_PRISMA === "true";

// Type for our prisma client (real or mock)
type PrismaClientType = RealPrismaClient | MockPrismaClient;

// Global singleton
const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClientType | undefined;
};

// Create the appropriate client
let prisma: PrismaClientType;

if (USE_MOCK) {
  console.log("⚠️ [Prisma] Using MOCK client for UI development");
  prisma = mockPrisma as unknown as PrismaClientType;
} else {
  try {
    if (globalForPrisma.prisma) {
      prisma = globalForPrisma.prisma;
    } else {
      prisma = new RealPrismaClient();
      if (process.env.NODE_ENV !== "production") {
        globalForPrisma.prisma = prisma;
      }
    }
    console.log("✅ [Prisma] Using REAL client");
  } catch (err) {
    console.error(err);
    console.warn("⚠️ [Prisma] Real client not available, falling back to mock");
    prisma = mockPrisma as unknown as PrismaClientType;
  }
}

export { prisma };

export default prisma;

// Export types for convenience
export type {
  User,
  Category,
  Book,
  BookSummary,
  BookChapter,
  BookReview,
  UserFavorite,
  UserReadingHistory,
  SubscriptionPlan,
  PaymentTransaction,
  SubscriptionOrder,
  AdminActivityLog,
  SystemSetting,
  BookWithRelations,
  UserWithRelations,
} from "./prisma-mock.types";
