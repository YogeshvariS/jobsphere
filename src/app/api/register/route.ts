import { NextResponse } from "next/server";

import User from "@/database/models/User";
import { connectDB } from "@/lib/db/mongodb";

import { hashPassword } from "@/modules/auth/services/register.service";
import { registerSchema } from "@/modules/auth/validations/register.schema";

export async function POST(request: Request) {
  try {
    const parsed = registerSchema.safeParse(
      await request.json().catch(() => null),
    );
    if (!parsed.success) {
      return NextResponse.json(
        { success: false, message: parsed.error.issues[0].message },
        { status: 400 },
      );
    }
    const validatedData = parsed.data;

    await connectDB();

    const existingUser = await User.findOne({
      email: validatedData.email,
    });

    if (existingUser) {
      return NextResponse.json(
        {
          success: false,
          message: "User already exists",
        },
        {
          status: 409,
        },
      );
    }

    const hashedPassword = await hashPassword(validatedData.password);

    const userDoc = await User.create({
      name: validatedData.name,
      email: validatedData.email,
      password: hashedPassword,
      role: validatedData.role,
    });

    return NextResponse.json(
      {
        success: true,
        message: "User registered successfully",
        data: {
          id: userDoc._id?.toString(),
          email: userDoc.email,
          role: userDoc.role,
        },
      },
      {
        status: 201,
      },
    );
  } catch (error) {
    if (
      error &&
      typeof error === "object" &&
      "code" in error &&
      error.code === 11000
    ) {
      return NextResponse.json(
        { success: false, message: "User already exists" },
        { status: 409 },
      );
    }
    console.error(
      "Registration failed",
      error instanceof Error ? error.name : "Unknown error",
    );

    return NextResponse.json(
      {
        success: false,
        message: "Failed to register user",
      },
      {
        status: 500,
      },
    );
  }
}
