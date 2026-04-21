import { redirect } from "next/navigation";

import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

import { PageHeader } from "./_components/page-header";
import { StatisticsDashboard } from "./_components/statistics-dashboard";
import { EmptyState } from "./_components/empty-state";
import { BooksTable } from "./_components/books-table";

export default async function AdminBookPage() {
  const session = await auth();

  if (!session?.user || session.user.role !== "ADMIN") {
    redirect("/admin/login");
  }

  const books = await prisma.book.findMany({
    include: {
      category: { select: { name: true } },
      _count: { select: { reviews: true } },
    },
    orderBy: { createdAt: "desc" },
  });

  const stats = {
    totalBooks: books.length,
    publishedBooks: books.filter((b) => b.isPublished).length,
    draftBooks: books.filter((b) => !b.isPublished).length,
    audioBooks: books.filter((b) => b.audioGenerated).length,
  };

  return (
    <div className="p-8">
      <PageHeader title="Books" description="Manage all books in the library" />

      <StatisticsDashboard {...stats} />

      {books.length === 0 ? <EmptyState /> : <BooksTable books={books} />}
    </div>
  );
}
