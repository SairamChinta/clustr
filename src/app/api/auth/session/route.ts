import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';

export async function POST(request: Request) {
  try {
    const { token } = await request.json();

    if (!token) {
      return NextResponse.json({ message: 'Token is required.' }, { status: 400 });
    }

    // This dedicated API route is allowed to set cookies
    const cookieStore = await cookies();
    cookieStore.set('session', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      maxAge: 60 * 60, // 1 hour
      path: '/',
    });

    return NextResponse.json({ message: 'Session cookie created.' }, { status: 200 });
  } catch (error) {
    return NextResponse.json({ message: 'Failed to set session.' }, { status: 500 });
  }
}
