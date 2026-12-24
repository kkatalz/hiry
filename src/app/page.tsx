import Link from 'next/link';

export default function HomePage() {
  return (
    <section className='space-y-6 py-8'>
      <h1 className='text-4xl font-bold tracking-tight'>Find your next role</h1>
      <p className='max-w-2xl text-lg text-stone-600'>
        Every vacancy page on this portal is rendered on the server with real
        HTML metadata so candidates and search engines can read job details
        immediately.
      </p>
      <div className='flex gap-4'>
        <Link
          href='/vacancies'
          className='rounded-md bg-stone-900 px-5 py-2.5 text-sm font-medium text-white hover:bg-stone-700'
        >
          Browse open positions
        </Link>
      </div>
    </section>
  );
}
  