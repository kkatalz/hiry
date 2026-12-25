import Link from 'next/link';

export default function VacancyNotFound() {
  return (
    <section className='space-y-4 rounded-lg border border-amber-200 bg-amber-50/50 p-8'>
      <h1 className='text-2xl font-bold text-amber-900'>Vacancy not found</h1>
      <p className='text-sm text-stone-600'>
        This position may have been closed or the link might be invalid.
      </p>

      <Link
        href='/vacancies'
        className='inline-block rounded-md bg-emerald-700 px-4 py-2 text-sm font-medium text-white hover:bg-emerald-800'
      >
        Browse all open positions
      </Link>
    </section>
  );
}
