'use client';

import { useTransition } from 'react';
import { toggleVacancyBookmarkCookie } from '@/app/actions/savedVacancies';

interface SaveVacancyButtonProps {
  vacancyId: string;
  isSaved: boolean;
}

export function SaveVacancyButton({
  vacancyId,
  isSaved,
}: SaveVacancyButtonProps) {
  const [isPending, startTransition] = useTransition();

  function handleToggle() {
    startTransition(async () => {
      await toggleVacancyBookmarkCookie(vacancyId);
    });
  }

  return (
    <button
      type='button'
      onClick={handleToggle}
      disabled={isPending}
      className={
        isSaved
          ? 'rounded border border-amber-500 bg-amber-50 px-3 py-1.5 text-xs font-semibold text-amber-800 hover:bg-amber-100 disabled:opacity-50 transition-colors'
          : 'rounded border border-emerald-700 bg-white px-3 py-1.5 text-xs font-medium text-emerald-800 hover:bg-emerald-50 disabled:opacity-50 transition-colors'
      }
    >
      {isPending ? 'Saving...' : isSaved ? '★ Saved' : '☆ Save job'}
    </button>
  );
}
