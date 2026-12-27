import type { Metadata } from 'next';
import { VacancyCard } from '@/components/VacancyCard';
import { getPublicTags, searchPublicVacancies } from '@/lib/vacanciesApi';
import { TimeCommitment } from '@/types/vacancy';
import { VacancyFilters } from '@/components/VacancyFilters';
import Link from 'next/link';
import { SaveVacancyButton } from '@/components/SaveVacancyButton';
import { readSavedVacancyIds } from '@/lib/savedVacancies';

export const metadata: Metadata = {
  title: 'Open Positions',
};

const VALID_COMMITMENTS: TimeCommitment[] = [
  'FULL_TIME',
  'PART_TIME',
  'PROJECT_BASED',
];

function buildPageHref(
  current: { name?: string; tag?: string; commitment?: string },
  targetPage: number,
): string {
  const params = new URLSearchParams();

  if (current.name) params.set('name', current.name);
  if (current.tag) params.set('tag', current.tag);
  if (current.commitment) params.set('commitment', current.commitment);
  params.set('page', String(targetPage));

  return `/vacancies?${params.toString()}`;
}

interface VacanciesPageProps {
  searchParams: Promise<{
    name?: string;
    tag?: string;
    commitment?: string;
    page?: string;
  }>;
}

export default async function VacanciesPage({
  searchParams,
}: VacanciesPageProps) {
  const query = await searchParams;
  const parsedPage = Math.max(1, Number(query.page) || 1);

  const validCommitment = VALID_COMMITMENTS.find(
    (item) => item === query.commitment,
  );

  const [vacanciesResult, availableTags, savedIds] = await Promise.all([
    searchPublicVacancies({
      name: query.name?.trim() || undefined,
      tags: query.tag ? [query.tag] : undefined,
      timeCommitment: validCommitment ? [validCommitment] : undefined,
      page: parsedPage,
      limit: 10,
    }),
    getPublicTags(),
    readSavedVacancyIds(),
  ]);

  const savedIdSet = new Set(savedIds);

  return (
    <section className='space-y-6'>
      <div>
        <h1 className='text-3xl font-bold tracking-tight text-emerald-900'>
          Open Positions
        </h1>
        <p className='mt-1 text-sm text-stone-600'>
          {vacanciesResult.total} open positions
        </p>
      </div>

      <VacancyFilters availableTags={availableTags} />

      {vacanciesResult.data.length === 0 ? (
        <p className='rounded-lg border border-stone-200 bg-white p-6 text-stone-600'>
          No vacancies match your current filters.
        </p>
      ) : (
        <div className='space-y-4'>
          {vacanciesResult.data.map((vacancy) => (
            <VacancyCard
              key={vacancy.id}
              vacancy={vacancy}
              actionSlot={
                <SaveVacancyButton
                  vacancyId={vacancy.id}
                  isSaved={savedIdSet.has(vacancy.id)}
                />
              }
            />
          ))}
        </div>
      )}

      {vacanciesResult.totalPages > 1 && (
        <nav
          aria-label='Pagination'
          className='flex items-center justify-between pt-2'
        >
          <span className='text-sm text-stone-600'>
            Page {vacanciesResult.page} of {vacanciesResult.totalPages}
          </span>

          <div className='flex gap-2'>
            {vacanciesResult.page > 1 && (
              <Link
                href={buildPageHref(query, vacanciesResult.page - 1)}
                className='rounded border border-emerald-200 bg-white px-3 py-1.5 text-sm font-medium text-emerald-800 hover:bg-emerald-50'
              >
                Previous
              </Link>
            )}

            {vacanciesResult.page < vacanciesResult.totalPages && (
              <Link
                href={buildPageHref(query, vacanciesResult.page + 1)}
                className='rounded border border-emerald-200 bg-white px-3 py-1.5 text-sm font-medium text-emerald-800 hover:bg-emerald-50'
              >
                Next
              </Link>
            )}
          </div>
        </nav>
      )}
    </section>
  );
}
