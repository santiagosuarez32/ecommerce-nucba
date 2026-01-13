import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import slugify from "slugify";

export async function POST(req: Request) {
  const formData = await req.formData();
  const id = formData.get("id") as string;

  if (!id) {
    return new Response("ID requerido", { status: 400 });
  }

  const product = await prisma.product.findUnique({
    where: { id },
  });

  if (!product) {
    return new Response("Producto no encontrado", { status: 404 });
  }

  const { id: _id, createdAt, slug, ...data } = product;

  const newSlug = slugify(
    `${product.name}-copia-${Date.now()}`,
    { lower: true }
  );

  await prisma.product.create({
    data: {
      ...data,
      name: `${product.name} (Copia)`,
      slug: newSlug,
    },
  });

  revalidatePath("/admin/products");

  return new Response(null, { status: 200 });
}
