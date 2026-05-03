"use server";

import { currentUser } from "@clerk/nextjs/server";
import { connectDB } from "@/lib/db";
import User from "@/models/user";

export async function syncUser() {
  const clerkUser = await currentUser();

  if (!clerkUser) return;

  await connectDB();

  const existingUser = await User.findOne({
    clerkId: clerkUser.id,
  });

  if (!existingUser) {
    await User.create({
      clerkId: clerkUser.id,
      name: clerkUser.firstName || "",
      email: clerkUser.emailAddresses[0].emailAddress,
    });
  }

  return { success: true };
}
