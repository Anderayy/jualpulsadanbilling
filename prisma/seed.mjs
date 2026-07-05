import { PrismaClient } from "@prisma/client";
import { hashSync } from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  const superAdmin = await prisma.role.upsert({
    where: { name: "Super Admin" },
    update: {},
    create: { name: "Super Admin", permissions: ["*"] },
  });

  await prisma.role.upsert({
    where: { name: "Finance" },
    update: {},
    create: { name: "Finance", permissions: ["payments.read", "reports.export", "deposits.manage"] },
  });

  await prisma.role.upsert({
    where: { name: "Customer Service" },
    update: {},
    create: { name: "Customer Service", permissions: ["tickets.manage", "orders.read", "refunds.request"] },
  });

  await prisma.admin.upsert({
    where: { email: "admin@jualpulsadanbilling.com" },
    update: {},
    create: {
      name: "Admin Loket",
      email: "admin@jualpulsadanbilling.com",
      passwordHash: hashSync("password123", 10),
      roleId: superAdmin.id,
    },
  });

  await prisma.user.upsert({
    where: { email: "user@jualpulsadanbilling.com" },
    update: {},
    create: {
      name: "User Loket",
      email: "user@jualpulsadanbilling.com",
      passwordHash: hashSync("password123", 10),
      phone: "081234567890",
      balance: 1250000,
      points: 1200,
    },
  });

  console.log("Seed completed. Demo accounts: user@jualpulsadanbilling.com and admin@jualpulsadanbilling.com / password123");
}

main().finally(async () => {
  await prisma.$disconnect();
});
