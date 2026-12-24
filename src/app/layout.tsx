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
        <header className='border-b border-stone-200 bg-white'>
          <nav className='mx-auto flex max-w-4xl items-center justify-between px-6 py-4'>
            <Link href='/' className='text-lg font-semibold tracking-tight'>
              Hiring Platform Careers
            </Link>

            <div className='flex items-center gap-5 text-sm'>
              <Link href='/vacancies' className='hover:underline'>
                Open positions
              </Link>
              <Link href='/saved' className='hover:underline'>
                Saved jobs
              </Link>

              {/* <a> tag for external app navigation outside Next.js */}
              <a
                href={`${mainAppUrl}/login`}
                className='rounded bg-stone-900 px-3 py-1.5 text-white hover:bg-stone-700'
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
