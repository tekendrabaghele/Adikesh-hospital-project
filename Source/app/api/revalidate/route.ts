import { NextRequest, NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';

export async function POST(req: NextRequest) {
  try {
    const { path, type } = await req.json();
    if (path) {
      if (type === 'layout' || type === 'page') {
        revalidatePath(path, type);
      } else {
        revalidatePath(path);
      }
      return NextResponse.json({ revalidated: true, path });
    }
    return NextResponse.json({ revalidated: false, message: 'Missing path' }, { status: 400 });
  } catch (err) {
    return NextResponse.json({ revalidated: false, message: 'Error revalidating' }, { status: 500 });
  }
}
