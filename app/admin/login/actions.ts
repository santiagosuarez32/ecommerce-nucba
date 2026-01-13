"use server";

import { prisma } from "@/lib/prisma";
import bcrypt from "bcryptjs";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export async function loginAdmin(formData: FormData) {
  const email = String(formData.get("email") || "").toLowerCase();
  const password = String(formData.get("password") || "");

  if (!email || !password) {
    throw new Error("Faltan credenciales");
  }

  const admin = await prisma.admin.findUnique({
    where: { email },
  });

  if (!admin) {
    throw new Error("Credenciales inválidas");
  }

  const ok = await bcrypt.compare(password, admin.password);

  if (!ok) {
    throw new Error("Credenciales inválidas");
  }


  const cookieStore = await cookies();

  cookieStore.set("admin_session", admin.id, {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
  });

  redirect("/admin/products");
}
