/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/no-unused-vars */

import type {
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
  UserRole,
  SubscriptionTier,
  SubscriptionStatus,
  PlanType,
  PaymentStatus,
  OrderStatus,
} from "./prisma-mock.types";

// Generic filter type for Prisma-like where clauses
type WhereCondition<T> = {
  [K in keyof T]?:
    | T[K]
    | {
        equals?: T[K];
        contains?: string;
        startsWith?: string;
        endsWith?: string;
        gt?: number;
        gte?: number;
        lt?: number;
        lte?: number;
        in?: any[];
      };
};

// Mock data store
interface MockDataStore {
  users: User[];
  categories: Category[];
  books: Book[];
  bookSummaries: BookSummary[];
  bookChapters: BookChapter[];
  reviews: BookReview[];
  favorites: UserFavorite[];
  readingHistory: UserReadingHistory[];
  subscriptionPlans: SubscriptionPlan[];
  paymentTransactions: PaymentTransaction[];
  subscriptionOrders: SubscriptionOrder[];
  adminActivityLogs: AdminActivityLog[];
  systemSettings: SystemSetting[];
}

// Helper to filter data based on where clause
function filterData<T extends Record<string, any>>(
  data: T[],
  where?: WhereCondition<T>,
): T[] {
  if (!where) return data;

  return data.filter((item) => {
    return Object.entries(where).every(([key, value]) => {
      if (!(key in item)) return true;

      const itemValue = item[key];

      if (
        typeof value === "object" &&
        value !== null &&
        !Array.isArray(value)
      ) {
        const conditions = value as Record<string, any>;

        for (const [operator, compareValue] of Object.entries(conditions)) {
          switch (operator) {
            case "equals":
              if (itemValue !== compareValue) return false;
              break;
            case "contains":
              if (!String(itemValue).includes(String(compareValue)))
                return false;
              break;
            case "startsWith":
              if (!String(itemValue).startsWith(String(compareValue)))
                return false;
              break;
            case "endsWith":
              if (!String(itemValue).endsWith(String(compareValue)))
                return false;
              break;
            case "gt":
              if (itemValue <= compareValue) return false;
              break;
            case "gte":
              if (itemValue < compareValue) return false;
              break;
            case "lt":
              if (itemValue >= compareValue) return false;
              break;
            case "lte":
              if (itemValue > compareValue) return false;
              break;
            case "in":
              if (!compareValue.includes(itemValue)) return false;
              break;
            default:
              if (itemValue !== compareValue) return false;
          }
        }
        return true;
      }

      return itemValue === value;
    });
  });
}

// Generate initial mock data
function generateMockData(): MockDataStore {
  const now = new Date();

  return {
    users: [
      {
        id: "user-1",
        email: "john@example.com",
        passwordHash: "mock_hash_123",
        fullName: "John Doe",
        role: "USER",
        subscriptionTier: "FREE",
        subscriptionStatus: "ACTIVE",
        subscriptionStartDate: new Date("2024-01-01"),
        subscriptionEndDate: new Date("2024-12-31"),
        stripeCustomerId: null,
        stripeSubscriptionId: null,
        audioListenTime: 3600,
        emailVerified: true,
        createdAt: now,
        updatedAt: now,
      },
      {
        id: "user-2",
        email: "admin@example.com",
        passwordHash: "mock_hash_456",
        fullName: "Admin User",
        role: "ADMIN",
        subscriptionTier: "YEARLY",
        subscriptionStatus: "ACTIVE",
        subscriptionStartDate: new Date("2024-01-01"),
        subscriptionEndDate: new Date("2025-01-01"),
        stripeCustomerId: "cus_mock_123",
        stripeSubscriptionId: "sub_mock_456",
        audioListenTime: 10800,
        emailVerified: true,
        createdAt: now,
        updatedAt: now,
      },
    ],
    categories: [
      {
        id: 1,
        name: "Business",
        slug: "business",
        description: "Business and leadership books",
        icon: "business-icon",
        displayOrder: 1,
        isActive: true,
        createdAt: now,
        updatedAt: now,
      },
      {
        id: 2,
        name: "Technology",
        slug: "technology",
        description: "Tech and programming books",
        icon: "tech-icon",
        displayOrder: 2,
        isActive: true,
        createdAt: now,
        updatedAt: now,
      },
    ],
    books: [
      {
        id: 1,
        title: "The Psychology of Money",
        slug: "psychology-of-money",
        author: "Morgan Housel",
        categoryId: 1,
        description: "Timeless lessons on wealth, greed, and happiness",
        coverImageUrl: "/covers/psychology-of-money.jpg",
        originalPdfUrl: null,
        originalPdfPath: "/books/psychology-of-money.pdf",
        publicationYear: 2020,
        isbn: "9780857197689",
        readingTimeMinutes: 240,
        totalAudioDuration: 14400,
        averageRating: 4.8,
        totalReviews: 1250,
        viewCount: 50000,
        isFeatured: true,
        isPublished: true,
        summaryGenerated: true,
        audioGenerated: true,
        createdById: "user-1",
        createdAt: now,
        updatedAt: now,
      },
      {
        id: 2,
        title: "Atomic Habits",
        slug: "atomic-habits",
        author: "James Clear",
        categoryId: 1,
        description: "Tiny changes, remarkable results",
        coverImageUrl: "/covers/atomic-habits.jpg",
        originalPdfUrl: null,
        originalPdfPath: "/books/atomic-habits.pdf",
        publicationYear: 2018,
        isbn: "9780735211292",
        readingTimeMinutes: 300,
        totalAudioDuration: 18000,
        averageRating: 4.9,
        totalReviews: 2000,
        viewCount: 75000,
        isFeatured: true,
        isPublished: true,
        summaryGenerated: true,
        audioGenerated: true,
        createdById: "user-1",
        createdAt: now,
        updatedAt: now,
      },
    ],
    bookSummaries: [
      {
        id: 1,
        bookId: 1,
        mainSummary: "A compelling summary of financial psychology...",
        keyTakeaways: JSON.stringify([
          "Money is just a tool",
          "Wealth is what you don't see",
        ]),
        fullSummary: "Full summary text here...",
        tableOfContents: JSON.stringify([
          { chapter: 1, title: "Introduction" },
        ]),
        createdAt: now,
        updatedAt: now,
      },
    ],
    bookChapters: [
      {
        id: 1,
        bookId: 1,
        chapterNumber: 1,
        chapterTitle: "Introduction",
        chapterSummary: "Chapter summary text...",
        audioUrl: "/audio/chapter-1.mp3",
        audioDuration: 1800,
        displayOrder: 1,
        createdAt: now,
        updatedAt: now,
      },
    ],
    reviews: [
      {
        id: 1,
        bookId: 1,
        userId: "user-1",
        rating: 5,
        reviewTitle: "Amazing book!",
        reviewText: "This completely changed my perspective...",
        isVerifiedPurchase: true,
        isApproved: true,
        helpfulCount: 45,
        createdAt: now,
        updatedAt: now,
      },
    ],
    favorites: [
      {
        id: 1,
        userId: "user-1",
        bookId: 1,
        createdAt: now,
      },
    ],
    readingHistory: [
      {
        id: 1,
        userId: "user-1",
        bookId: 1,
        lastAccessed: now,
        completionPercentage: 75,
        audioPosition: 5400,
        createdAt: now,
        updatedAt: now,
      },
    ],
    subscriptionPlans: [
      {
        id: 1,
        planName: "Monthly Plan",
        planType: "MONTHLY",
        price: 9.99,
        features: JSON.stringify([
          "Unlimited books",
          "Audio access",
          "Summaries",
        ]),
        stripePriceId: "price_monthly_123",
        isActive: true,
        displayOrder: 1,
        createdAt: now,
        updatedAt: now,
      },
      {
        id: 2,
        planName: "Yearly Plan",
        planType: "YEARLY",
        price: 99.99,
        features: JSON.stringify([
          "Unlimited books",
          "Audio access",
          "Summaries",
          "Save 16%",
        ]),
        stripePriceId: "price_yearly_456",
        isActive: true,
        displayOrder: 2,
        createdAt: now,
        updatedAt: now,
      },
    ],
    paymentTransactions: [
      {
        id: 1,
        userId: "user-1",
        stripePaymentIntentId: "pi_mock_123",
        amount: 9.99,
        currency: "USD",
        paymentStatus: "SUCCEEDED",
        planType: "MONTHLY",
        metadata: JSON.stringify({}),
        createdAt: now,
        updatedAt: now,
      },
    ],
    subscriptionOrders: [
      {
        id: 1,
        userId: "user-1",
        planType: "MONTHLY",
        amount: 9.99,
        currency: "USD",
        paymentMethod: "BANK_TRANSFER",
        paymentProofUrl: "/proofs/proof-123.jpg",
        transactionReference: "TRX-12345",
        orderStatus: "APPROVED",
        approvedBy: "user-2",
        approvedAt: now,
        rejectedReason: null,
        notes: "Payment verified",
        createdAt: now,
        updatedAt: now,
      },
    ],
    adminActivityLogs: [
      {
        id: 1,
        adminId: "user-2",
        actionType: "APPROVE_SUBSCRIPTION",
        targetType: "subscription_order",
        targetId: 1,
        description: "Approved subscription order #1",
        ipAddress: "192.168.1.1",
        createdAt: now,
      },
    ],
    systemSettings: [
      {
        id: 1,
        settingKey: "site_name",
        settingValue: "Book Audio Platform",
        settingType: "STRING",
        description: "Site display name",
        updatedAt: now,
      },
    ],
  };
}

// Create mock Prisma Client
export function createMockPrisma() {
  let mockData = generateMockData();

  const resetData = () => {
    mockData = generateMockData();
  };

  const client = {
    // User model
    user: {
      findMany: async ({
        where,
        orderBy,
        skip,
        take,
      }: {
        where?: WhereCondition<User>;
        orderBy?: Record<string, "asc" | "desc">;
        skip?: number;
        take?: number;
      } = {}): Promise<User[]> => {
        let results = filterData(mockData.users, where);

        if (orderBy) {
          const [field, direction] = Object.entries(orderBy)[0];
          results.sort((a, b) => {
            const aVal = a[field as keyof User];
            const bVal = b[field as keyof User];
            if (!aVal || !bVal) return -1;
            if (direction === "asc") {
              return aVal > bVal ? 1 : -1;
            }
            return aVal < bVal ? 1 : -1;
          });
        }

        if (skip) results = results.slice(skip);
        if (take) results = results.slice(0, take);

        return results;
      },

      findUnique: async ({
        where,
      }: {
        where: { id?: string; email?: string };
      }): Promise<User | null> => {
        const user = mockData.users.find(
          (u) =>
            (where.id && u.id === where.id) ||
            (where.email && u.email === where.email),
        );
        return user || null;
      },

      findFirst: async ({
        where,
      }: { where?: WhereCondition<User> } = {}): Promise<User | null> => {
        const users = filterData(mockData.users, where);
        return users[0] || null;
      },

      create: async ({
        data,
      }: {
        data: Omit<
          User,
          | "id"
          | "createdAt"
          | "updatedAt"
          | "audioListenTime"
          | "emailVerified"
          | "role"
          | "subscriptionTier"
          | "subscriptionStatus"
        > &
          Partial<User>;
      }): Promise<User> => {
        const newUser: User = {
          id: `user-${Date.now()}`,
          createdAt: new Date(),
          updatedAt: new Date(),
          audioListenTime: 0,
          emailVerified: false,
          role: "USER",
          subscriptionTier: "FREE",
          subscriptionStatus: "INACTIVE",
          ...data,
        };
        mockData.users.push(newUser);
        return newUser;
      },

      update: async ({
        where,
        data,
      }: {
        where: { id: string };
        data: Partial<User>;
      }): Promise<User> => {
        const index = mockData.users.findIndex((u) => u.id === where.id);
        if (index === -1) throw new Error("User not found");

        mockData.users[index] = {
          ...mockData.users[index],
          ...data,
          updatedAt: new Date(),
        };
        return mockData.users[index];
      },

      delete: async ({ where }: { where: { id: string } }): Promise<User> => {
        const index = mockData.users.findIndex((u) => u.id === where.id);
        if (index === -1) throw new Error("User not found");

        const deleted = mockData.users[index];
        mockData.users.splice(index, 1);
        return deleted;
      },

      count: async ({
        where,
      }: { where?: WhereCondition<User> } = {}): Promise<number> => {
        return filterData(mockData.users, where).length;
      },
    },

    // Category model
    category: {
      findMany: async ({
        where,
        orderBy,
      }: {
        where?: WhereCondition<Category>;
        orderBy?: Record<string, "asc" | "desc">;
      } = {}): Promise<Category[]> => {
        const results = filterData(mockData.categories, where);

        if (orderBy) {
          const [field, direction] = Object.entries(orderBy)[0];
          results.sort((a, b) => {
            const aVal = a[field as keyof Category];
            const bVal = b[field as keyof Category];
            if (!aVal || !bVal) return -1;
            if (direction === "asc") {
              return aVal > bVal ? 1 : -1;
            }
            return aVal < bVal ? 1 : -1;
          });
        }

        return results;
      },

      findUnique: async ({
        where,
      }: {
        where: { id?: number; slug?: string };
      }): Promise<Category | null> => {
        const category = mockData.categories.find(
          (c) =>
            (where.id && c.id === where.id) ||
            (where.slug && c.slug === where.slug),
        );
        return category || null;
      },

      findFirst: async ({
        where,
      }: {
        where?: WhereCondition<Category>;
      } = {}): Promise<Category | null> => {
        const categories = filterData(mockData.categories, where);
        return categories[0] || null;
      },

      create: async ({
        data,
      }: {
        data: Omit<
          Category,
          "id" | "createdAt" | "updatedAt" | "displayOrder" | "isActive"
        > &
          Partial<Category>;
      }): Promise<Category> => {
        const newCategory: Category = {
          id: mockData.categories.length + 1,
          createdAt: new Date(),
          updatedAt: new Date(),
          displayOrder: 0,
          isActive: true,
          ...data,
        };
        mockData.categories.push(newCategory);
        return newCategory;
      },

      update: async ({
        where,
        data,
      }: {
        where: { id: number };
        data: Partial<Category>;
      }): Promise<Category> => {
        const index = mockData.categories.findIndex((c) => c.id === where.id);
        if (index === -1) throw new Error("Category not found");

        mockData.categories[index] = {
          ...mockData.categories[index],
          ...data,
          updatedAt: new Date(),
        };
        return mockData.categories[index];
      },

      delete: async ({
        where,
      }: {
        where: { id: number };
      }): Promise<Category> => {
        const index = mockData.categories.findIndex((c) => c.id === where.id);
        if (index === -1) throw new Error("Category not found");

        const deleted = mockData.categories[index];
        mockData.categories.splice(index, 1);
        return deleted;
      },

      count: async ({
        where,
      }: { where?: WhereCondition<Category> } = {}): Promise<number> => {
        return filterData(mockData.categories, where).length;
      },
    },

    // Book model
    book: {
      findMany: async ({
        where,
        include,
        take,
        skip,
        orderBy,
      }: {
        where?: WhereCondition<Book>;
        include?: {
          category?: boolean;
          summary?: boolean;
          chapters?: boolean;
          reviews?: boolean;
          createdBy?: boolean;
        };
        take?: number;
        skip?: number;
        orderBy?: Record<string, "asc" | "desc">;
      } = {}): Promise<BookWithRelations[]> => {
        let results = filterData(mockData.books, where);

        if (orderBy) {
          const [field, direction] = Object.entries(orderBy)[0];
          results.sort((a, b) => {
            const aVal = a[field as keyof Book];
            const bVal = b[field as keyof Book];
            if (!aVal || !bVal) return -1;
            if (direction === "asc") {
              return aVal > bVal ? 1 : -1;
            }
            return aVal < bVal ? 1 : -1;
          });
        }

        if (skip) results = results.slice(skip);
        if (take) results = results.slice(0, take);

        if (include) {
          return results.map((book) => ({
            ...book,
            category: include.category
              ? mockData.categories.find((c) => c.id === book.categoryId)
              : undefined,
            summary: include.summary
              ? mockData.bookSummaries.find((s) => s.bookId === book.id)
              : undefined,
            chapters: include.chapters
              ? mockData.bookChapters
                  .filter((ch) => ch.bookId === book.id)
                  .sort((a, b) => a.displayOrder - b.displayOrder)
              : undefined,
            reviews: include.reviews
              ? mockData.reviews.filter((r) => r.bookId === book.id)
              : undefined,
            createdBy: include.createdBy
              ? mockData.users.find((u) => u.id === book.createdById)
              : undefined,
          }));
        }

        return results;
      },

      findUnique: async ({
        where,
        include,
      }: {
        where: { id?: number; slug?: string };
        include?: {
          category?: boolean;
          summary?: boolean;
          chapters?: boolean;
          reviews?: boolean;
          createdBy?: boolean;
        };
      }): Promise<BookWithRelations | null> => {
        const book = mockData.books.find(
          (b) =>
            (where.id && b.id === where.id) ||
            (where.slug && b.slug === where.slug),
        );

        if (book && include) {
          return {
            ...book,
            category: include.category
              ? mockData.categories.find((c) => c.id === book.categoryId)
              : undefined,
            summary: include.summary
              ? mockData.bookSummaries.find((s) => s.bookId === book.id)
              : undefined,
            chapters: include.chapters
              ? mockData.bookChapters
                  .filter((ch) => ch.bookId === book.id)
                  .sort((a, b) => a.displayOrder - b.displayOrder)
              : undefined,
            reviews: include.reviews
              ? mockData.reviews.filter((r) => r.bookId === book.id)
              : undefined,
            createdBy: include.createdBy
              ? mockData.users.find((u) => u.id === book.createdById)
              : undefined,
          };
        }

        return book || null;
      },

      findFirst: async ({
        where,
        include,
      }: {
        where?: WhereCondition<Book>;
        include?: {
          category?: boolean;
          summary?: boolean;
          chapters?: boolean;
          reviews?: boolean;
        };
      } = {}): Promise<BookWithRelations | null> => {
        const book = filterData(mockData.books, where)[0] || null;

        if (book && include) {
          return {
            ...book,
            category: include.category
              ? mockData.categories.find((c) => c.id === book.categoryId)
              : undefined,
            summary: include.summary
              ? mockData.bookSummaries.find((s) => s.bookId === book.id)
              : undefined,
            chapters: include.chapters
              ? mockData.bookChapters.filter((ch) => ch.bookId === book.id)
              : undefined,
            reviews: include.reviews
              ? mockData.reviews.filter((r) => r.bookId === book.id)
              : undefined,
          };
        }

        return book;
      },

      create: async ({
        data,
      }: {
        data: Omit<
          Book,
          | "id"
          | "createdAt"
          | "updatedAt"
          | "averageRating"
          | "totalReviews"
          | "viewCount"
          | "readingTimeMinutes"
          | "totalAudioDuration"
          | "isFeatured"
          | "isPublished"
          | "summaryGenerated"
          | "audioGenerated"
        > &
          Partial<Book>;
      }): Promise<Book> => {
        const newBook: Book = {
          id: mockData.books.length + 1,
          createdAt: new Date(),
          updatedAt: new Date(),
          averageRating: 0,
          totalReviews: 0,
          viewCount: 0,
          readingTimeMinutes: 15,
          totalAudioDuration: 0,
          isFeatured: false,
          isPublished: false,
          summaryGenerated: false,
          audioGenerated: false,
          ...data,
        };
        mockData.books.push(newBook);
        return newBook;
      },

      update: async ({
        where,
        data,
      }: {
        where: { id: number };
        data: Partial<Book>;
      }): Promise<Book> => {
        const index = mockData.books.findIndex((b) => b.id === where.id);
        if (index === -1) throw new Error("Book not found");

        mockData.books[index] = {
          ...mockData.books[index],
          ...data,
          updatedAt: new Date(),
        };
        return mockData.books[index];
      },

      delete: async ({ where }: { where: { id: number } }): Promise<Book> => {
        const index = mockData.books.findIndex((b) => b.id === where.id);
        if (index === -1) throw new Error("Book not found");

        const deleted = mockData.books[index];
        mockData.books.splice(index, 1);
        return deleted;
      },

      count: async ({
        where,
      }: { where?: WhereCondition<Book> } = {}): Promise<number> => {
        return filterData(mockData.books, where).length;
      },
    },

    // BookSummary model
    bookSummary: {
      findUnique: async ({
        where,
      }: {
        where: { bookId: number };
      }): Promise<BookSummary | null> => {
        const summary = mockData.bookSummaries.find(
          (s) => s.bookId === where.bookId,
        );
        return summary || null;
      },

      create: async ({
        data,
      }: {
        data: Omit<BookSummary, "id" | "createdAt" | "updatedAt">;
      }): Promise<BookSummary> => {
        const newSummary: BookSummary = {
          id: mockData.bookSummaries.length + 1,
          createdAt: new Date(),
          updatedAt: new Date(),
          ...data,
        };
        mockData.bookSummaries.push(newSummary);
        return newSummary;
      },

      update: async ({
        where,
        data,
      }: {
        where: { bookId: number };
        data: Partial<BookSummary>;
      }): Promise<BookSummary> => {
        const index = mockData.bookSummaries.findIndex(
          (s) => s.bookId === where.bookId,
        );
        if (index === -1) throw new Error("Summary not found");

        mockData.bookSummaries[index] = {
          ...mockData.bookSummaries[index],
          ...data,
          updatedAt: new Date(),
        };
        return mockData.bookSummaries[index];
      },

      upsert: async ({
        where,
        create,
        update,
      }: {
        where: { bookId: number };
        create: Omit<BookSummary, "id" | "createdAt" | "updatedAt">;
        update: Partial<BookSummary>;
      }): Promise<BookSummary> => {
        const existing = mockData.bookSummaries.find(
          (s) => s.bookId === where.bookId,
        );

        if (existing) {
          return client.bookSummary.update({ where, data: update });
        } else {
          return client.bookSummary.create({ data: create });
        }
      },
    },

    // BookChapter model
    bookChapter: {
      findMany: async ({
        where,
        orderBy,
      }: {
        where?: WhereCondition<BookChapter>;
        orderBy?: Record<string, "asc" | "desc">;
      } = {}): Promise<BookChapter[]> => {
        const results = filterData(mockData.bookChapters, where);

        if (orderBy) {
          const [field, direction] = Object.entries(orderBy)[0];
          results.sort((a, b) => {
            const aVal = a[field as keyof BookChapter];
            const bVal = b[field as keyof BookChapter];
            if (!aVal || !bVal) return -1;
            if (direction === "asc") {
              return aVal > bVal ? 1 : -1;
            }
            return aVal < bVal ? 1 : -1;
          });
        } else {
          results.sort((a, b) => a.displayOrder - b.displayOrder);
        }

        return results;
      },

      findFirst: async ({
        where,
      }: {
        where?: WhereCondition<BookChapter>;
      } = {}): Promise<BookChapter | null> => {
        const chapters = filterData(mockData.bookChapters, where);
        return chapters[0] || null;
      },

      create: async ({
        data,
      }: {
        data: Omit<BookChapter, "id" | "createdAt" | "updatedAt">;
      }): Promise<BookChapter> => {
        const newChapter: BookChapter = {
          id: mockData.bookChapters.length + 1,
          createdAt: new Date(),
          updatedAt: new Date(),
          ...data,
        };
        mockData.bookChapters.push(newChapter);
        return newChapter;
      },

      update: async ({
        where,
        data,
      }: {
        where: { id: number };
        data: Partial<BookChapter>;
      }): Promise<BookChapter> => {
        const index = mockData.bookChapters.findIndex(
          (ch) => ch.id === where.id,
        );
        if (index === -1) throw new Error("Chapter not found");

        mockData.bookChapters[index] = {
          ...mockData.bookChapters[index],
          ...data,
          updatedAt: new Date(),
        };
        return mockData.bookChapters[index];
      },

      deleteMany: async ({
        where,
      }: {
        where: { bookId: number };
      }): Promise<{ count: number }> => {
        const toDelete = mockData.bookChapters.filter(
          (ch) => ch.bookId === where.bookId,
        );
        mockData.bookChapters = mockData.bookChapters.filter(
          (ch) => ch.bookId !== where.bookId,
        );
        return { count: toDelete.length };
      },
    },

    // BookReview model
    bookReview: {
      findMany: async ({
        where,
      }: { where?: WhereCondition<BookReview> } = {}): Promise<
        BookReview[]
      > => {
        return filterData(mockData.reviews, where);
      },

      findUnique: async ({
        where,
      }: {
        where: { id: number };
      }): Promise<BookReview | null> => {
        const review = mockData.reviews.find((r) => r.id === where.id);
        return review || null;
      },

      create: async ({
        data,
      }: {
        data: Omit<
          BookReview,
          "id" | "createdAt" | "updatedAt" | "helpfulCount" | "isApproved"
        > &
          Partial<BookReview>;
      }): Promise<BookReview> => {
        const newReview: BookReview = {
          id: mockData.reviews.length + 1,
          createdAt: new Date(),
          updatedAt: new Date(),
          helpfulCount: 0,
          isApproved: true,
          ...data,
        };
        mockData.reviews.push(newReview);

        // Update book average rating
        const bookReviews = mockData.reviews.filter(
          (r) => r.bookId === data.bookId,
        );
        const avgRating =
          bookReviews.reduce((sum, r) => sum + r.rating, 0) /
          bookReviews.length;
        const bookIndex = mockData.books.findIndex((b) => b.id === data.bookId);
        if (bookIndex !== -1) {
          mockData.books[bookIndex].averageRating = parseFloat(
            avgRating.toFixed(2),
          );
          mockData.books[bookIndex].totalReviews = bookReviews.length;
        }

        return newReview;
      },

      update: async ({
        where,
        data,
      }: {
        where: { id: number };
        data: Partial<BookReview>;
      }): Promise<BookReview> => {
        const index = mockData.reviews.findIndex((r) => r.id === where.id);
        if (index === -1) throw new Error("Review not found");

        mockData.reviews[index] = {
          ...mockData.reviews[index],
          ...data,
          updatedAt: new Date(),
        };
        return mockData.reviews[index];
      },

      delete: async ({
        where,
      }: {
        where: { id: number };
      }): Promise<BookReview> => {
        const index = mockData.reviews.findIndex((r) => r.id === where.id);
        if (index === -1) throw new Error("Review not found");

        const deleted = mockData.reviews[index];
        mockData.reviews.splice(index, 1);
        return deleted;
      },
    },

    // UserFavorite model
    userFavorite: {
      findMany: async ({
        where,
      }: { where?: WhereCondition<UserFavorite> } = {}): Promise<
        UserFavorite[]
      > => {
        return filterData(mockData.favorites, where);
      },

      findUnique: async ({
        where,
      }: {
        where: { userId_bookId: { userId: string; bookId: number } };
      }): Promise<UserFavorite | null> => {
        const favorite = mockData.favorites.find(
          (f) =>
            f.userId === where.userId_bookId.userId &&
            f.bookId === where.userId_bookId.bookId,
        );
        return favorite || null;
      },

      create: async ({
        data,
      }: {
        data: Omit<UserFavorite, "id" | "createdAt">;
      }): Promise<UserFavorite> => {
        const newFavorite: UserFavorite = {
          id: mockData.favorites.length + 1,
          createdAt: new Date(),
          ...data,
        };
        mockData.favorites.push(newFavorite);
        return newFavorite;
      },

      delete: async ({
        where,
      }: {
        where: { userId_bookId: { userId: string; bookId: number } };
      }): Promise<UserFavorite> => {
        const index = mockData.favorites.findIndex(
          (f) =>
            f.userId === where.userId_bookId.userId &&
            f.bookId === where.userId_bookId.bookId,
        );
        if (index === -1) throw new Error("Favorite not found");

        const deleted = mockData.favorites[index];
        mockData.favorites.splice(index, 1);
        return deleted;
      },
    },

    // UserReadingHistory model
    userReadingHistory: {
      findUnique: async ({
        where,
      }: {
        where: { userId_bookId: { userId: string; bookId: number } };
      }): Promise<UserReadingHistory | null> => {
        const history = mockData.readingHistory.find(
          (h) =>
            h.userId === where.userId_bookId.userId &&
            h.bookId === where.userId_bookId.bookId,
        );
        return history || null;
      },

      upsert: async ({
        where,
        create,
        update,
      }: {
        where: { userId_bookId: { userId: string; bookId: number } };
        create: Omit<UserReadingHistory, "id" | "createdAt" | "updatedAt">;
        update: Partial<UserReadingHistory>;
      }): Promise<UserReadingHistory> => {
        const existing = mockData.readingHistory.find(
          (h) =>
            h.userId === where.userId_bookId.userId &&
            h.bookId === where.userId_bookId.bookId,
        );

        if (existing) {
          const index = mockData.readingHistory.findIndex(
            (h) => h.id === existing.id,
          );
          mockData.readingHistory[index] = {
            ...existing,
            ...update,
            updatedAt: new Date(),
          };
          return mockData.readingHistory[index];
        } else {
          const newHistory: UserReadingHistory = {
            id: mockData.readingHistory.length + 1,
            createdAt: new Date(),
            updatedAt: new Date(),
            ...create,
          };
          mockData.readingHistory.push(newHistory);
          return newHistory;
        }
      },

      update: async ({
        where,
        data,
      }: {
        where: { id: number };
        data: Partial<UserReadingHistory>;
      }): Promise<UserReadingHistory> => {
        const index = mockData.readingHistory.findIndex(
          (h) => h.id === where.id,
        );
        if (index === -1) throw new Error("Reading history not found");

        mockData.readingHistory[index] = {
          ...mockData.readingHistory[index],
          ...data,
          updatedAt: new Date(),
        };
        return mockData.readingHistory[index];
      },
    },

    // SubscriptionPlan model
    subscriptionPlan: {
      findMany: async ({
        where,
        orderBy,
      }: {
        where?: WhereCondition<SubscriptionPlan>;
        orderBy?: Record<string, "asc" | "desc">;
      } = {}): Promise<SubscriptionPlan[]> => {
        const results = filterData(mockData.subscriptionPlans, where);

        if (orderBy) {
          const [field, direction] = Object.entries(orderBy)[0];
          results.sort((a, b) => {
            const aVal = a[field as keyof SubscriptionPlan];
            const bVal = b[field as keyof SubscriptionPlan];
            if (direction === "asc") {
              return aVal > bVal ? 1 : -1;
            }
            return aVal < bVal ? 1 : -1;
          });
        }

        return results;
      },

      findUnique: async ({
        where,
      }: {
        where: { id: number };
      }): Promise<SubscriptionPlan | null> => {
        const plan = mockData.subscriptionPlans.find((p) => p.id === where.id);
        return plan || null;
      },

      findFirst: async ({
        where,
      }: {
        where?: WhereCondition<SubscriptionPlan>;
      } = {}): Promise<SubscriptionPlan | null> => {
        const plans = filterData(mockData.subscriptionPlans, where);
        return plans[0] || null;
      },
    },

    // PaymentTransaction model
    paymentTransaction: {
      create: async ({
        data,
      }: {
        data: Omit<
          PaymentTransaction,
          "id" | "createdAt" | "updatedAt" | "paymentStatus"
        > &
          Partial<PaymentTransaction>;
      }): Promise<PaymentTransaction> => {
        const newTransaction: PaymentTransaction = {
          id: mockData.paymentTransactions.length + 1,
          createdAt: new Date(),
          updatedAt: new Date(),
          paymentStatus: "PENDING",
          ...data,
        };
        mockData.paymentTransactions.push(newTransaction);
        return newTransaction;
      },

      findMany: async ({
        where,
        orderBy,
      }: {
        where?: WhereCondition<PaymentTransaction>;
        orderBy?: Record<string, "asc" | "desc">;
      } = {}): Promise<PaymentTransaction[]> => {
        const results = filterData(mockData.paymentTransactions, where);

        if (orderBy) {
          const [field, direction] = Object.entries(orderBy)[0];
          results.sort((a, b) => {
            const aVal = a[field as keyof PaymentTransaction];
            const bVal = b[field as keyof PaymentTransaction];
            if (direction === "asc") {
              return aVal > bVal ? 1 : -1;
            }
            return aVal < bVal ? 1 : -1;
          });
        }

        return results;
      },

      update: async ({
        where,
        data,
      }: {
        where: { id: number };
        data: Partial<PaymentTransaction>;
      }): Promise<PaymentTransaction> => {
        const index = mockData.paymentTransactions.findIndex(
          (t) => t.id === where.id,
        );
        if (index === -1) throw new Error("Transaction not found");

        mockData.paymentTransactions[index] = {
          ...mockData.paymentTransactions[index],
          ...data,
          updatedAt: new Date(),
        };
        return mockData.paymentTransactions[index];
      },
    },

    // SubscriptionOrder model
    subscriptionOrder: {
      create: async ({
        data,
      }: {
        data: Omit<
          SubscriptionOrder,
          "id" | "createdAt" | "updatedAt" | "orderStatus" | "paymentMethod"
        > &
          Partial<SubscriptionOrder>;
      }): Promise<SubscriptionOrder> => {
        const newOrder: SubscriptionOrder = {
          id: mockData.subscriptionOrders.length + 1,
          createdAt: new Date(),
          updatedAt: new Date(),
          orderStatus: "PENDING",
          paymentMethod: "BANK_TRANSFER",
          ...data,
        };
        mockData.subscriptionOrders.push(newOrder);
        return newOrder;
      },

      findMany: async ({
        where,
        orderBy,
      }: {
        where?: WhereCondition<SubscriptionOrder>;
        orderBy?: Record<string, "asc" | "desc">;
      } = {}): Promise<SubscriptionOrder[]> => {
        const results = filterData(mockData.subscriptionOrders, where);

        if (orderBy) {
          const [field, direction] = Object.entries(orderBy)[0];
          results.sort((a, b) => {
            const aVal = a[field as keyof SubscriptionOrder];
            const bVal = b[field as keyof SubscriptionOrder];
            if (!aVal || !bVal) return -1;
            if (direction === "asc") {
              return aVal > bVal ? 1 : -1;
            }
            return aVal < bVal ? 1 : -1;
          });
        }

        return results;
      },

      update: async ({
        where,
        data,
      }: {
        where: { id: number };
        data: Partial<SubscriptionOrder>;
      }): Promise<SubscriptionOrder> => {
        const index = mockData.subscriptionOrders.findIndex(
          (o) => o.id === where.id,
        );
        if (index === -1) throw new Error("Order not found");

        mockData.subscriptionOrders[index] = {
          ...mockData.subscriptionOrders[index],
          ...data,
          updatedAt: new Date(),
        };
        return mockData.subscriptionOrders[index];
      },
    },

    // AdminActivityLog model
    adminActivityLog: {
      create: async ({
        data,
      }: {
        data: Omit<AdminActivityLog, "id" | "createdAt">;
      }): Promise<AdminActivityLog> => {
        const newLog: AdminActivityLog = {
          id: mockData.adminActivityLogs.length + 1,
          createdAt: new Date(),
          ...data,
        };
        mockData.adminActivityLogs.push(newLog);
        return newLog;
      },

      findMany: async ({
        where,
        orderBy,
        take,
        skip,
      }: {
        where?: WhereCondition<AdminActivityLog>;
        orderBy?: Record<string, "asc" | "desc">;
        take?: number;
        skip?: number;
      } = {}): Promise<AdminActivityLog[]> => {
        let results = filterData(mockData.adminActivityLogs, where);

        if (orderBy) {
          const [field, direction] = Object.entries(orderBy)[0];
          results.sort((a, b) => {
            const aVal = a[field as keyof AdminActivityLog];
            const bVal = b[field as keyof AdminActivityLog];
            if (!aVal || !bVal) return -1;
            if (direction === "asc") {
              return aVal > bVal ? 1 : -1;
            }
            return aVal < bVal ? 1 : -1;
          });
        }

        if (skip) results = results.slice(skip);
        if (take) results = results.slice(0, take);

        return results;
      },
    },

    // SystemSetting model
    systemSetting: {
      findUnique: async ({
        where,
      }: {
        where: { settingKey: string };
      }): Promise<SystemSetting | null> => {
        const setting = mockData.systemSettings.find(
          (s) => s.settingKey === where.settingKey,
        );
        return setting || null;
      },

      findMany: async (): Promise<SystemSetting[]> => {
        return mockData.systemSettings;
      },

      update: async ({
        where,
        data,
      }: {
        where: { settingKey: string };
        data: Partial<SystemSetting>;
      }): Promise<SystemSetting> => {
        const index = mockData.systemSettings.findIndex(
          (s) => s.settingKey === where.settingKey,
        );
        if (index === -1) throw new Error("Setting not found");

        mockData.systemSettings[index] = {
          ...mockData.systemSettings[index],
          ...data,
          updatedAt: new Date(),
        };
        return mockData.systemSettings[index];
      },

      upsert: async ({
        where,
        create,
        update,
      }: {
        where: { settingKey: string };
        create: Omit<SystemSetting, "id" | "updatedAt">;
        update: Partial<SystemSetting>;
      }): Promise<SystemSetting> => {
        const existing = mockData.systemSettings.find(
          (s) => s.settingKey === where.settingKey,
        );

        if (existing) {
          return client.systemSetting.update({ where, data: update });
        } else {
          const newSetting: SystemSetting = {
            id: mockData.systemSettings.length + 1,
            updatedAt: new Date(),
            ...create,
          };
          mockData.systemSettings.push(newSetting);
          return newSetting;
        }
      },
    },

    // Utility methods
    $disconnect: async (): Promise<void> => {
      // No-op for mock
    },

    $transaction: async <T>(
      queries: T[] | ((client: any) => Promise<T>),
    ): Promise<T[]> => {
      if (Array.isArray(queries)) {
        return Promise.all(queries);
      }
      return [await queries(client)] as T[];
    },

    // Helper to reset all mock data
    resetData: (): void => {
      mockData = generateMockData();
    },

    // Helper to get current mock data (for testing)
    getMockData: (): MockDataStore => {
      return { ...mockData };
    },
  };

  return client;
}

// Export singleton instance
export const mockPrisma = createMockPrisma();

// Export type for the mock client
export type MockPrismaClient = ReturnType<typeof createMockPrisma>;
