"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

export async function saveProduct(formData: FormData) {
  const id = formData.get("id") as string | null;

  const data = {
    name: formData.get("name") as string,
    price: Number(formData.get("price")),
    category: formData.get("category") as string,
    flavor: formData.get("flavor") as string | null,
    onSale: formData.get("onSale") === "on",
    discount: formData.get("discount")
      ? Number(formData.get("discount"))
      : null,
    description: formData.get("description") as string,
    image: formData.get("image") as string | null,
  };

  if (id) {
    await prisma.product.update({
      where: { id },
      data,
    });
  } else {
    await prisma.product.create({ data });
  }

  revalidatePath("/admin/products");
}
