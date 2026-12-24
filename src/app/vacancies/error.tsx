'use client';

interface VacanciesErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function VacanciesError({ error, reset }: VacanciesErrorProps) {
  return (
    <div className='rounded-lg border border-red-200 bg-red-50 p-6 space-y-3'>
      <h2 className='text-lg font-semibold text-red-900'>
        Could not load open positions
      </h2>
      <p className='text-sm text-red-800'>{error.message}</p>
      <button
        type='button'
        onClick={reset}
        className='rounded bg-red-900 px-4 py-2 text-sm text-white hover:bg-red-800'
      >
        Try again
      </button>
    </div>
  );
}
