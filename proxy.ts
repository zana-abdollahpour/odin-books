import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";

//  Protected routes:
//  - /dashboard - Requires authentication
//  - /admin - Requires ADMIN role
//  - /favorites - Requires authentication

export default auth((req) => {
  const { nextUrl } = req;
  const isLoggedIn = !!req.auth;
  const isAdmin = req.auth?.user?.role === "ADMIN";

  // Define protected routes
  const isProtectedRoute =
    nextUrl.pathname.startsWith("/dashboard") ||
    nextUrl.pathname.startsWith("/favorites");

  const isAdminRoute = nextUrl.pathname.startsWith("/admin");
  const isAdminLoginPage = nextUrl.pathname === "/admin/login";

  const isAuthPage =
    nextUrl.pathname.startsWith("/login") ||
    nextUrl.pathname.startsWith("/register");

  // Redirect to login if trying to access that our protected route if this user is not logged in.
  if (isProtectedRoute && !isLoggedIn) {
    const loginUrl = new URL("/login", nextUrl.origin);
    loginUrl.searchParams.set("callbackUrl", nextUrl.pathname);
    return NextResponse.redirect(loginUrl);
  }

  // Allow access to admin login page.
  if (isAdminLoginPage) {
    // If already logged in as admin, redirect to admin dashboard
    if (isLoggedIn && isAdmin) {
      return NextResponse.redirect(new URL("admin/dashboard", nextUrl.origin));
    }
    return NextResponse.next();
  }

  // Redirect to admin login if trying to access admin route and not as admin
  if (isAdminRoute && (!isLoggedIn || !isAdmin)) {
    return NextResponse.redirect(new URL("/admin/login", nextUrl.origin));
  }

  // Protect user dashboard
  if (isAuthPage && isLoggedIn) {
    return NextResponse.redirect(new URL("/dashboard", nextUrl.origin));
  }

  return NextResponse.next();
});
