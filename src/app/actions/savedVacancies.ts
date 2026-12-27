'use server';

import { revalidatePath } from 'next/cache';
import { cookies } from 'next/headers';
import {
  readSavedVacancyIds,
  SAVED_VACANCIES_COOKIE,
} from '@/lib/savedVacancies';

export async function toggleVacancyBookmarkCookie(
  vacancyId: string,
): Promise<void> {
  const savedVacancyIds = await readSavedVacancyIds();
  const alreadySaved = savedVacancyIds.includes(vacancyId);

  const nextIds = alreadySaved
    ? savedVacancyIds.filter((id) => id !== vacancyId)
    : [...savedVacancyIds, vacancyId];

  const cookieStore = await cookies();
  cookieStore.set(SAVED_VACANCIES_COOKIE, JSON.stringify(nextIds), {
    httpOnly: true,
    sameSite: 'lax',
    path: '/',
    maxAge: 60 * 60 * 24 * 30, // 30 days
  });

  revalidatePath('/vacancies');
  revalidatePath(`/vacancies/${vacancyId}`);
  revalidatePath('/saved');
}
