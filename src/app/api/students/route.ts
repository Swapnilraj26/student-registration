import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET() {
  try {
    const students = await prisma.student.findMany({
      orderBy: { enrollmentDate: 'desc' }
    });
    return NextResponse.json(students);
  } catch (error) {
    console.error("Error fetching students:", error);
    return NextResponse.json({ error: "Failed to fetch students" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { firstName, lastName, email, course } = body;

    // Validate
    if (!firstName || !lastName || !email || !course) {
      return NextResponse.json({ error: "All fields are required" }, { status: 400 });
    }

    const newStudent = await prisma.student.create({
      data: {
        firstName,
        lastName,
        email,
        course,
      }
    });

    return NextResponse.json(newStudent, { status: 201 });
  } catch (error: any) {
    console.error("Error creating student:", error);
    if (error.code === 'P2002') {
      return NextResponse.json({ error: "A student with this email already exists" }, { status: 400 });
    }
    return NextResponse.json({ error: "Failed to create student" }, { status: 500 });
  }
}
