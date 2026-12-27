import { revalidatePath, revalidateTag } from 'next/cache';
import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  const expectedSecret = process.env.REVALIDATE_SECRET;
  const providedSecret = request.headers.get('x-revalidate-secret');

  if (!expectedSecret || providedSecret !== expectedSecret) {
    return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
  }

  // Clear tagged tags-list cache and any cached listings/detail pages
  revalidateTag('vacancy-tags', 'max');
  revalidatePath('/vacancies');
  revalidatePath('/vacancies/[id]', 'page');

  return NextResponse.json({
    revalidated: true,
    timestamp: new Date().toISOString(),
  });
}
