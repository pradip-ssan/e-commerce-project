"use server";

import { connectDB } from "@/lib/db";

export async function testDBConnection() {
  try {
    await connectDB();
    return { success: true, message: "Database connected ✅" };
  } catch (error) {
    return { success: false, message: "DB connection failed ❌" };
  }
}
