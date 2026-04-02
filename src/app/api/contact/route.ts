import { NextResponse } from "next/server";
import { PrismaClient } from "../../../generated/prisma/client";

import { PrismaLibSql } from "@prisma/adapter-libsql";
import { createClient } from "@libsql/client";

const libsql = createClient({
  url: process.env.DATABASE_URL || "file:dev.db",
});
// @ts-ignore: bypass type error
const adapter = new PrismaLibSql(libsql);

// Ensure a single instance in dev
const globalForPrisma = global as unknown as { prisma: PrismaClient };
const prisma = globalForPrisma.prisma || new PrismaClient({ adapter });
if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { name, email, message, score, severity } = body;

    // Basic Validation
    if (!name || name.length < 2) {
      return NextResponse.json({ error: "Invalid name" }, { status: 400 });
    }
    
    if (!email || !/^\S+@\S+\.\S+$/.test(email)) {
      return NextResponse.json({ error: "Invalid email" }, { status: 400 });
    }

    if (typeof score !== "number" || score < 0 || score > 60) {
      return NextResponse.json({ error: "Invalid score" }, { status: 400 });
    }

    const validSeverities = ["Minimal", "Mild", "Moderate", "Severe"];
    if (!validSeverities.includes(severity)) {
      return NextResponse.json({ error: "Invalid severity" }, { status: 400 });
    }

    // Save to DB
    await prisma.contact.create({
      data: {
        name,
        email,
        message: message || null,
        score,
        severity,
      },
    });

    return NextResponse.json({ success: true }, { status: 201 });
  } catch (error) {
    console.error("Error creating contact:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
