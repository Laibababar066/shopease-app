import { PrismaClient } from "@prisma/client";
import { hash } from "bcryptjs";
import { products } from "../src/lib/products";

const prisma = new PrismaClient();

async function main() {
  const passwordHash = await hash("ShopEaseTest123!", 10);
  await prisma.user.upsert({
    where: { email: "test@shopease.local" },
    update: { name: "ShopEase Test User", passwordHash },
    create: { name: "ShopEase Test User", email: "test@shopease.local", passwordHash },
  });

  for (const product of products) {
    await prisma.product.upsert({
      where: { id: product.id },
      update: {
        slug: product.slug,
        name: product.name,
        description: product.description,
        priceCents: Math.round(product.price * 100),
        category: product.category,
        image: product.image,
        stock: product.stock,
        rating: product.rating,
        badge: product.badge,
        isNew: Boolean(product.isNew),
      },
      create: {
        id: product.id,
        slug: product.slug,
        name: product.name,
        description: product.description,
        priceCents: Math.round(product.price * 100),
        category: product.category,
        image: product.image,
        stock: product.stock,
        rating: product.rating,
        badge: product.badge,
        isNew: Boolean(product.isNew),
      },
    });
  }

  console.log("Seeded ShopEase test user and 12 products.");
}

main()
  .catch((error: unknown) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(async () => prisma.$disconnect());