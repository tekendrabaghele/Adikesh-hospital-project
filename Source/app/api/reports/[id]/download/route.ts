import { NextResponse } from 'next/server';
import { getDownloadPresignedUrl } from '@/app/actions/reports';

export async function GET(request: Request, context: { params: Promise<{ id: string }> }) {
  try {
    const { id: reportId } = await context.params;
    if (!reportId) {
      return new NextResponse('Report ID is required', { status: 400 });
    }

    const presignedUrl = await getDownloadPresignedUrl(reportId);

    // Redirect the user directly to the secure S3 object URL
    return NextResponse.redirect(presignedUrl);
  } catch (error: any) {
    console.error('Download error:', error);
    if (error.message === 'Unauthorized' || error.message === 'Unauthorized to view this report') {
      return new NextResponse('Unauthorized', { status: 403 });
    }
    return new NextResponse('Internal Server Error', { status: 500 });
  }
}

