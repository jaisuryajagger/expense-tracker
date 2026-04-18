import { NextAuthOptions } from "next-auth";
import GoogleProvider from "next-auth/providers/google";
import { PrismaAdapter } from "@auth/prisma-adapter";
import { prisma } from "@/lib/prisma";

export const authOptions: NextAuthOptions = {
  adapter: PrismaAdapter(prisma) as any,
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID as string,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET as string,
    }),
  ],
  session: {
    strategy: "jwt",
  },
  callbacks: {
    async session({ session, token }) {
      if (session.user) {
        if (token.sub) {
          session.user.id = token.sub;
        }
      }
      return session;
    },
    async jwt({ token, user }) {
      if (user) {
        token.sub = user.id;
      }
      return token;
    },
  },
  events: {
    async createUser({ user }) {
      // Seed default categories
      const defaultCategories = [
        { name: "Food", icon: "🍽️", color: "#EF4444" },
        { name: "Transport", icon: "🚗", color: "#3B82F6" },
        { name: "Bills", icon: "📄", color: "#F59E0B" },
        { name: "Shopping", icon: "🛍️", color: "#EC4899" },
        { name: "Health", icon: "⚕️", color: "#10B981" },
        { name: "Entertainment", icon: "🎬", color: "#8B5CF6" },
      ];

      await prisma.category.createMany({
        data: defaultCategories.map((cat) => ({
          ...cat,
          userId: user.id,
        })),
      });
    },
  },
};
