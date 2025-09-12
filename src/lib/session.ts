import { cookies } from 'next/headers';
import { jwtVerify } from 'jose';

// Ensure your JWT_SECRET is available in your environment variables
const JWT_SECRET = new TextEncoder().encode(process.env.JWT_SECRET!);

/**
 * Reads the 'session' cookie, verifies the JWT, and returns the user's session payload.
 * Returns null if the cookie doesn't exist or the token is invalid.
 */
export async function getUserFromSession() {
  // FIX: Await the promise from the cookies() function to get the actual cookie store.
  const cookieStore = await cookies();
  const sessionCookie = cookieStore.get('session')?.value;

  if (!sessionCookie) {
    return null; // No session cookie found
  }

  try {
    // Verify the JWT to ensure it's valid and not tampered with
    const { payload } = await jwtVerify(sessionCookie, JWT_SECRET);
    
    // The payload contains the user data you stored in the token
    return payload as { userId: string; email: string; iat: number; exp: number };
  } catch (error) {
    // This will catch errors if the token is expired or invalid
    console.error("JWT verification failed:", error);
    return null;
  }
}

