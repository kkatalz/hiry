import Link from 'next/link';
import type { GeneralVacancy } from '@/types/vacancy';

function formatSalary(min?: number | null, max?: number | null): string {
  if (min != null && max != null)
    return `$${min.toLocaleString()} – $${max.toLocaleString()}`;

  if (min != null) return `From $${min.toLocaleString()}`;
  if (max != null) return `Up to $${max.toLocaleString()}`;

  return 'Salary not specified';
}

interface VacancyCardProps {
  vacancy: GeneralVacancy;
  actionSlot?: React.ReactNode;
}

export function VacancyCard({ vacancy, actionSlot }: VacancyCardProps) {
  return (
    <article className='rounded-lg border border-stone-200 bg-white p-5 shadow-xs transition-colors hover:border-emerald-300'>
      <div className='flex items-start justify-between gap-4'>
        <div>
          <h2 className='text-lg font-semibold text-emerald-950'>
            <Link
              href={`/vacancies/${vacancy.id}`}
              className='hover:text-emerald-700 hover:underline'
            >
              {vacancy.name}
            </Link>
          </h2>
          <p className='mt-1 text-sm text-stone-600'>
            <span className='font-medium text-emerald-800'>
              {formatSalary(vacancy.minSalary, vacancy.maxSalary)}
            </span>
            {vacancy.timeCommitment
              ? ` · ${vacancy.timeCommitment.replace('_', ' ')}`
              : ''}
            {vacancy.requiredYearsOfExperience != null
              ? ` · ${vacancy.requiredYearsOfExperience}+ yrs exp`
              : ''}
          </p>
        </div>
        {actionSlot}
      </div>

      <p className='mt-3 line-clamp-2 text-sm text-stone-700'>
        {vacancy.description}
      </p>

      {vacancy.tags && vacancy.tags.length > 0 && (
        <div className='mt-4 flex flex-wrap gap-2'>
          {vacancy.tags.map((tag) => (
            <span
              key={tag}
              className='rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-xs font-medium text-emerald-800'
            >
              {tag}
            </span>
          ))}
        </div>
      )}
    </article>
  );
}
