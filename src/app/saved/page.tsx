import type { Metadata } from 'next';
import Link from 'next/link';
import { SaveVacancyButton } from '@/components/SaveVacancyButton';
import { VacancyCard } from '@/components/VacancyCard';
import { readSavedVacancyIds } from '@/lib/savedVacancies';
import { getPublicVacancyById } from '@/lib/vacanciesApi';
import type { GeneralVacancy } from '@/types/vacancy';

export const metadata: Metadata = {
  title: 'Saved Jobs',
};

export default async function SavedVacanciesPage() {
  const savedIds = await readSavedVacancyIds();

  // Fetch every saved vacancy from NestJS in parallel and drop any that were deleted
  const results = await Promise.all(
    savedIds.map((id) => getPublicVacancyById(id)),
  );
  const vacancies = results.filter(
    (item): item is GeneralVacancy => item !== null,
  );

  return (
    <section className='space-y-6'>
      <h1 className='text-3xl font-bold tracking-tight text-emerald-900'>
        Saved Jobs ({vacancies.length})
      </h1>

      {vacancies.length === 0 ? (
        <div className='space-y-3 rounded-lg border border-stone-200 bg-white p-6'>
          <p className='text-stone-600'>
            You have not saved any vacancies yet.
          </p>
          <Link
            href='/vacancies'
            className='text-sm font-medium text-emerald-700 hover:underline'
          >
            Browse open positions →
          </Link>
        </div>
      ) : (
        <div className='space-y-4'>
          {vacancies.map((vacancy) => (
            <VacancyCard
              key={vacancy.id}
              vacancy={vacancy}
              actionSlot={
                <SaveVacancyButton vacancyId={vacancy.id} isSaved={true} />
              }
            />
          ))}
        </div>
      )}
    </section>
  );
}
