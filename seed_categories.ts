import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const defaultCategories = [
  { name: "Food", icon: "🍽️", color: "#EF4444" },
  { name: "Transport", icon: "🚗", color: "#3B82F6" },
  { name: "Bills", icon: "📄", color: "#F59E0B" },
  { name: "Shopping", icon: "🛍️", color: "#EC4899" },
  { name: "Health", icon: "⚕️", color: "#10B981" },
  { name: "Entertainment", icon: "🎬", color: "#8B5CF6" },
];

async function main() {
  const users = await prisma.user.findMany();
  
  for (const user of users) {
    console.log(`Seeding categories for user: ${user.email}`);
    
    for (const cat of defaultCategories) {
      await prisma.category.upsert({
        where: {
          name_userId: {
            name: cat.name,
            userId: user.id,
          },
        },
        update: {},
        create: {
          ...cat,
          userId: user.id,
        },
      });
    }
  }
  
  console.log("Seeding finished.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
