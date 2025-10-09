import { NextResponse } from "next/server";
import { generateToken } from "@/lib/auth";
import { cookies } from "next/headers";

export async function POST(req: Request) {
  const { name, email, password } = await req.json();

  if (!name || !email || !password) {
    return NextResponse.json({ message: "Invalid input" }, { status: 400 });
  }

  const token = await generateToken({ name, email });

  (await cookies()).set({
    name: "token",
    value: token,
    httpOnly: true,
    path: "/",
    maxAge: 60 * 60, // 1 jam
    sameSite: "lax",
  });

  return NextResponse.json({ success: true });
}
