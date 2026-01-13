const { PrismaClient } = require("@prisma/client");
const slugify = require("slugify");

const prisma = new PrismaClient();

async function main() {
  const products = await prisma.product.findMany({
    where: { slug: null },
  });

  console.log(`🔍 Productos sin slug: ${products.length}`);

  for (const product of products) {
    const slug = slugify(product.name, {
      lower: true,
      strict: true,
    });

    await prisma.product.update({
      where: { id: product.id },
      data: { slug },
    });

    console.log(`✅ ${product.name} → ${slug}`);
  }

  console.log("🎉 Slugs generados correctamente");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
