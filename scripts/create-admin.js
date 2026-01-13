const bcrypt = require("bcryptjs");
const { PrismaClient } = require("@prisma/client");

const prisma = new PrismaClient();

async function main() {
  const email = "admin@admin.com";
  const password = "123456";

  const hash = await bcrypt.hash(password, 10);

  await prisma.admin.create({
    data: {
      email,
      password: hash,
    },
  });

  console.log("✅ Admin creado correctamente");
  console.log("Email:", email);
  console.log("Password:", password);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
