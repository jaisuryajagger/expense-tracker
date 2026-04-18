import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

const DEFAULT_CATEGORIES = [
  { name: "Food", icon: "🍔", color: "#ef4444" },
  { name: "Transport", icon: "🚗", color: "#f97316" },
  { name: "Bills", icon: "📄", color: "#eab308" },
  { name: "Shopping", icon: "🛍️", color: "#8b5cf6" },
  { name: "Health", icon: "💊", color: "#22c55e" },
  { name: "Entertainment", icon: "🎮", color: "#3b82f6" },
];

export async function GET(req: NextRequest) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id)
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  let categories = await prisma.category.findMany({
    where: { userId: session.user.id },
  });

  if (categories.length === 0) {
    categories = await Promise.all(
      DEFAULT_CATEGORIES.map((cat) =>
        prisma.category.create({
          data: { ...cat, userId: session.user.id },
        })
      )
    );
  }

  return NextResponse.json(categories);
}

export async function POST(req: NextRequest) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id)
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = await req.json();
  const category = await prisma.category.create({
    data: { ...body, userId: session.user.id },
  });

  return NextResponse.json(category, { status: 201 });
}