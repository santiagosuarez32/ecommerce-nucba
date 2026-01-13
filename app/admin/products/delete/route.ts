import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

export async function POST(req: Request) {
  const formData = await req.formData();
  const id = formData.get("id") as string;

  if (!id) {
    return new Response("ID requerido", { status: 400 });
  }

  await prisma.product.deleteMany({
    where: { id },
  });

  revalidatePath("/admin/products");

  return new Response(null, { status: 200 });
}
