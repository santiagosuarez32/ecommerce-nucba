import { prisma } from "@/lib/prisma";
import bcrypt from "bcryptjs";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const formData = await req.formData();

  const email = String(formData.get("email") || "").toLowerCase();
  const password = String(formData.get("password") || "");

  const admin = await prisma.admin.findUnique({
    where: { email },
  });

  if (!admin) {
    return NextResponse.redirect(
      new URL("/admin/login?error=1", req.url),
      303
    );
  }

  const ok = await bcrypt.compare(password, admin.password);
  if (!ok) {
    return NextResponse.redirect(
      new URL("/admin/login?error=1", req.url),
      303
    );
  }

  const res = NextResponse.redirect(
    new URL("/admin/products", req.url),
    303
  );

  res.cookies.set("admin_session", admin.id, {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
  });

  return res;
}
