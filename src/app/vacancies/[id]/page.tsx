import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  getPublicVacancyById,
  getPublicVacancyQuestions,
} from '@/lib/vacanciesApi';

export async function generateMetadata({
  params,
}: VacancyDetailPageProps): Promise<Metadata> {
  const { id } = await params;
  const vacancy = await getPublicVacancyById(id);

  if (!vacancy) {
    return { title: 'Vacancy Not Found' };
  }

  return {
    title: vacancy.name,
    description: vacancy.description.slice(0, 160),
  };
}

interface VacancyDetailPageProps {
  params: Promise<{ id: string }>;
}

export default async function VacancyDetailPage({
  params,
}: VacancyDetailPageProps) {
  const { id } = await params;

  const [vacancy, questions] = await Promise.all([
    getPublicVacancyById(id),
    getPublicVacancyQuestions(id),
  ]);

  if (!vacancy) {
    notFound();
  }

  const mainAppUrl =
    process.env.NEXT_PUBLIC_MAIN_APP_URL ?? 'http://localhost:5173';

  return (
    <article className='space-y-6 rounded-xl border border-stone-200 bg-white p-8 shadow-xs'>
      <Link
        href='/vacancies'
        className='inline-block text-sm font-medium text-emerald-700 hover:underline'
      >
        ← Back to open positions
      </Link>

      <header className='space-y-2 border-b border-stone-200 pb-6'>
        <h1 className='text-3xl font-bold tracking-tight text-emerald-950'>
          {vacancy.name}
        </h1>

        <p className='text-sm text-stone-600'>
          {vacancy.timeCommitment
            ? vacancy.timeCommitment.replace('_', ' ')
            : 'Flexible commitment'}

          {vacancy.requiredYearsOfExperience != null
            ? ` · ${vacancy.requiredYearsOfExperience}+ years experience`
            : ''}

          {vacancy.minSalary != null || vacancy.maxSalary != null ? (
            <span className='font-semibold text-emerald-700'>
              {` · $${vacancy.minSalary ?? '?'} – $${vacancy.maxSalary ?? '?'}`}
            </span>
          ) : null}
        </p>
      </header>

      <section className='space-y-2'>
        <h2 className='text-lg font-semibold text-emerald-900'>
          About this role
        </h2>

        <p className='whitespace-pre-line text-stone-700'>
          {vacancy.description}
        </p>
      </section>

      {vacancy.languageRequirements &&
        vacancy.languageRequirements.length > 0 && (
          <section className='space-y-2'>
            <h2 className='text-lg font-semibold text-emerald-900'>
              Language requirements
            </h2>

            <ul className='flex flex-wrap gap-2'>
              {vacancy.languageRequirements.map((lang, index) => (
                <li
                  key={`${lang.code ?? 'any'}-${index}`}
                  className='rounded-full border border-amber-200 bg-amber-50 px-3 py-1 text-xs font-medium text-amber-900'
                >
                  {lang.code ?? 'Any language'}{' '}
                  {lang.level ? `(${lang.level})` : ''}
                </li>
              ))}
            </ul>
          </section>
        )}

      {questions.length > 0 && (
        <section className='space-y-2'>
          <h2 className='text-lg font-semibold text-emerald-900'>
            Screening questions preview ({questions.length})
          </h2>

          <ul className='list-disc space-y-1 pl-5 text-sm text-stone-700'>
            {questions.map((question) => (
              <li key={question.questionId}>
                {question.label}
                {question.isRequired ? (
                  <span className='ml-1.5 text-xs font-medium text-amber-700'>
                    (Required)
                  </span>
                ) : (
                  <span className='ml-1.5 text-xs text-stone-500'>
                    (Optional)
                  </span>
                )}
              </li>
            ))}
          </ul>
        </section>
      )}

      <div className='pt-4'>
        <a
          href={`${mainAppUrl}/browse/${vacancy.id}`}
          className='inline-block rounded-md bg-emerald-700 px-5 py-2.5 text-sm font-medium text-white hover:bg-emerald-800 transition-colors'
        >
          Apply in Hiring Platform →
        </a>
      </div>
    </article>
  );
}
