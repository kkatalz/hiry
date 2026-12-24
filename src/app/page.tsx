import Link from 'next/link';

export default function HomePage() {
  return (
    <section className='space-y-6 rounded-xl border border-emerald-100 bg-white p-8 shadow-xs'>
      <span className='inline-block rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-800'>
        Public Job Board
      </span>

      <h1 className='text-4xl font-bold tracking-tight text-emerald-950'>
        Find your next role
      </h1>

      <p className='max-w-2xl text-lg text-stone-600'>
        Every vacancy page on this portal is rendered on the server with real
        HTML metadata so candidates and search engines can read job details
        immediately.
      </p>

      <div className='flex gap-4'>
        <Link
          href='/vacancies'
          className='rounded-md bg-emerald-700 px-5 py-2.5 text-sm font-medium text-white hover:bg-emerald-800 transition-colors'
        >
          Browse open positions →
        </Link>
      </div>
    </section>
  );
}
