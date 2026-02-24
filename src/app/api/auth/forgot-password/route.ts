import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function POST(request: Request) {
  try {
    const { email } = await request.json();

    // Check if user exists
    const user = await prisma.user.findUnique({
      where: { email },
    });

    // Always return success to prevent email enumeration
    if (!user) {
      return NextResponse.json({
        message: 'If an account with that email exists, we sent a reset link.',
      });
    }

    // In a real app, you would:
    // 1. Generate a reset token
    // 2. Save it to the database with expiry
    // 3. Send email with reset link

    // For now, just return success
    return NextResponse.json({
      message: 'If an account with that email exists, we sent a reset link.',
    });
  } catch (error) {
    console.error('Forgot password error:', error);
    return NextResponse.json(
      { error: 'Failed to process request' },
      { status: 500 }
    );
  }
}
