import type { Metadata } from 'next';
import { VacancyCard } from '@/components/VacancyCard';
import { getPublicTags, searchPublicVacancies } from '@/lib/vacanciesApi';

export const metadata: Metadata = {
  title: 'Open Positions',
};

export default async function VacanciesPage() {
  const [vacanciesResult, availableTags] = await Promise.all([
    searchPublicVacancies({ page: 1, limit: 10 }),
    getPublicTags(),
  ]);

  return (
    <section className='space-y-6'>
      <div>
        <h1 className='text-3xl font-bold tracking-tight text-emerald-900'>
          Open Positions
        </h1>
        <p className='mt-1 text-sm text-stone-600'>
          {vacanciesResult.total} open positions · {availableTags.length} skill
          tags
        </p>
      </div>

      {vacanciesResult.data.length === 0 ? (
        <p className='rounded-lg border border-stone-200 bg-white p-6 text-stone-600'>
          No vacancies match your criteria.
        </p>
      ) : (
        <div className='space-y-4'>
          {vacanciesResult.data.map((vacancy) => (
            <VacancyCard key={vacancy.id} vacancy={vacancy} />
          ))}
        </div>
      )}
    </section>
  );
}
