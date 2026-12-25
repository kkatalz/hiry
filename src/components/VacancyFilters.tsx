'use client';

import { useState } from 'react';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import type { TimeCommitment } from '@/types/vacancy';

const COMMITMENT_OPTIONS: { value: TimeCommitment; label: string }[] = [
  { value: 'FULL_TIME', label: 'Full-time' },
  { value: 'PART_TIME', label: 'Part-time' },
  { value: 'PROJECT_BASED', label: 'Project-based' },
];

interface VacancyFiltersProps {
  availableTags: string[];
}

export function VacancyFilters({ availableTags }: VacancyFiltersProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const [name, setName] = useState(searchParams.get('name') ?? '');
  const [tag, setTag] = useState(searchParams.get('tag') ?? '');
  const [commitment, setCommitment] = useState(
    searchParams.get('commitment') ?? '',
  );

  function handleSubmit(event: React.SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    const params = new URLSearchParams();

    if (name.trim()) params.set('name', name.trim());
    if (tag) params.set('tag', tag);
    if (commitment) params.set('commitment', commitment);

    // Reset to page 1 whenever filters change
    params.set('page', '1');

    const query = params.toString();

    router.push(query ? `${pathname}?${query}` : pathname);
  }

  function handleReset() {
    setName('');
    setTag('');
    setCommitment('');
    router.push(pathname);
  }

  return (
    <form
      onSubmit={handleSubmit}
      className='grid gap-3 rounded-lg border border-emerald-100 bg-white p-4 shadow-2xs sm:grid-cols-4'
    >
      <input
        type='text'
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder='Search by title...'
        aria-label='Search by title'
        className='rounded border border-stone-300 px-3 py-2 text-sm focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-100'
      />

      <select
        value={tag}
        onChange={(e) => setTag(e.target.value)}
        aria-label='Filter by tag'
        className='rounded border border-stone-300 px-3 py-2 text-sm focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-100'
      >
        <option value=''>All tags</option>
        {availableTags.map((item) => (
          <option key={item} value={item}>
            {item}
          </option>
        ))}
      </select>

      <select
        value={commitment}
        onChange={(e) => setCommitment(e.target.value)}
        aria-label='Filter by time commitment'
        className='rounded border border-stone-300 px-3 py-2 text-sm focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-100'
      >
        <option value=''>Any commitment</option>
        {COMMITMENT_OPTIONS.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>

      <div className='flex gap-2'>
        <button
          type='submit'
          className='flex-1 rounded bg-emerald-700 px-3 py-2 text-sm font-medium text-white hover:bg-emerald-800 transition-colors'
        >
          Filter
        </button>
        <button
          type='button'
          onClick={handleReset}
          className='rounded border border-stone-300 px-3 py-2 text-sm text-stone-700 hover:border-emerald-300 hover:bg-emerald-50 transition-colors'
        >
          Reset
        </button>
      </div>
    </form>
  );
}
