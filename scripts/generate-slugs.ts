import { PrismaClient } from "@prisma/client";
import slugify from "slugify";

const prisma = new PrismaClient();

async function main() {
  const products = await prisma.product.findMany({
    where: { slug: null },
  });

  for (const product of products) {
    await prisma.product.update({
      where: { id: product.id },
      data: {
        slug: slugify(product.name, {
          lower: true,
          strict: true,
        }),
      },
    });
  }

  console.log("✅ Slugs generados correctamente");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
