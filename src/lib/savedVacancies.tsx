import { cookies } from 'next/headers';

export const SAVED_VACANCIES_COOKIE = 'saved_vacancies';

export async function readSavedVacancyIds(): Promise<string[]> {
  const cookieStore = await cookies();
  const rawValue = cookieStore.get(SAVED_VACANCIES_COOKIE)?.value;
  if (!rawValue) return [];

  try {
    const parsed = JSON.parse(rawValue);
    if (!Array.isArray(parsed)) return [];

    return parsed.filter((item): item is string => typeof item === 'string');
  } catch {
    return [];
  }
}
