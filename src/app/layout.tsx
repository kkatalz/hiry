import type { Metadata } from 'next';
import Link from 'next/link';
import './globals.css';

export const metadata: Metadata = {
  title: {
    default: 'Hiring Platform - Public Careers',
    template: '%s | Hiring Platform Careers',
  },
  description: 'Browse open positions powered by the Hiring Platform API.',
};

// Header
export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const mainAppUrl =
    process.env.NEXT_PUBLIC_MAIN_APP_URL ?? 'http://localhost:5173';

  return (
    <html lang='en'>
      <body className='min-h-screen bg-stone-50 text-stone-900 antialiased'>
        <header className='border-b border-emerald-100 bg-white shadow-2xs'>
          <nav className='mx-auto flex max-w-4xl items-center justify-between px-6 py-4'>
            <Link
              href='/'
              className='text-lg font-bold tracking-tight text-emerald-800'
            >
              Hiring Platform Careers
            </Link>
            <div className='flex items-center gap-5 text-sm font-medium text-stone-700'>
              <Link href='/vacancies' className='hover:text-emerald-700'>
                Open positions
              </Link>
              <Link href='/saved' className='hover:text-emerald-700'>
                Saved jobs
              </Link>

              {/* <a> tag for external app navigation outside Next.js */}
              <a
                href={`${mainAppUrl}/login`}
                className='rounded-md bg-emerald-700 px-3.5 py-1.5 text-white hover:bg-emerald-800 transition-colors'
              >
                Recruiter / Candidate Login
              </a>
            </div>
          </nav>
        </header>
        <main className='mx-auto max-w-4xl px-6 py-10'>{children}</main>
      </body>
    </html>
  );
}
