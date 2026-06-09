// middleware.js
import createMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";
import { NextResponse } from "next/server";

const intlMiddleware = createMiddleware(routing);

export default function middleware(request) {
  const { pathname } = request.nextUrl;

  // 1. جلب الـ Cookies الخاصة بالصلاحيات
  const token = request.cookies.get("session_token")?.value;
  const userRole = request.cookies.get("user_role")?.value;

  // استخراج الـ locale من المسار (/ar/... أو /en/...)
  const locale = pathname.split("/")[1] || "ar";

  // 2. حماية صفحة الـ Signup:
  //    - لو الـ user_role = "admin"   → لا يُسمح له بالتسجيل
  //    - لو المسار يحتوي /admin/     → لا يُسمح بفتح الـ signup منه
  const isSignupPage =
    pathname.endsWith("/auth/signup") ||
    pathname.includes("/auth/signup/");

  const isAdminPath =
    pathname.includes("/admin") ||
    (typeof request.headers.get("referer") === "string" &&
      request.headers.get("referer").includes("/admin"));

  if (isSignupPage && token && (userRole === "admin" || isAdminPath)) {
    // لو أدمن حاول يفتح صفحة التسجيل → رجّعه للصفحة الرئيسية
    return NextResponse.redirect(new URL(`/${locale}`, request.url));
  }

  // 3. حماية صفحة Join: لو المستخدم بيزنس يحاول دخول صفحة الانضمام للعملاء
  const isJoinPage =
    pathname.endsWith("/join") || pathname.includes("/join/");

  if (token && userRole === "business" && isJoinPage) {
    return NextResponse.redirect(
      new URL(`/${locale}/business/dashboard`, request.url)
    );
  }

  // 4. إذا مرت الشروط بسلام، دعه يكمل إلى intlMiddleware لتنسيق اللغة
  return intlMiddleware(request);
}

export const config = {
  // Match all pathnames except API, Next.js internals, etc.
  matcher: "/((?!api|trpc|_next|_vercel|.*\\..*).*)",
};