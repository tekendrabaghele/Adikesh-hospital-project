import { NextResponse } from 'next/server';
import { getUser } from '@/lib/auth/server-user';

export async function GET() {
  try {
    const user = await getUser();
    if (!user) {
      return NextResponse.json({ authenticated: false }, { status: 401 });
    }
    
    // Return safe public fields for the client
    return NextResponse.json({ 
      authenticated: true,
      user: {
        role: user.role,
      }
    });
  } catch (error) {
    return NextResponse.json({ authenticated: false }, { status: 401 });
  }
}
