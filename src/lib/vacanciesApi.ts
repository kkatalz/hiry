import type {
  GeneralVacancy,
  PaginatedResponse,
  PublicVacancyFilters,
  PublicVacancyQuestion,
} from '@/types/vacancy';

function getApiBaseUrl(): string {
  return (
    process.env.API_BASE_URL ?? 'https://hiring-platform-api-h3bz.onrender.com'
  );
}

// POST /vacancies/public/search
export async function searchPublicVacancies(
  filters: PublicVacancyFilters = {},
): Promise<PaginatedResponse<GeneralVacancy>> {
  const body: PublicVacancyFilters = {
    page: filters.page ?? 1,
    limit: filters.limit ?? 10,
  };

  if (filters.name) body.name = filters.name;
  if (filters.tags && filters.tags.length > 0) body.tags = filters.tags;
  if (filters.timeCommitment && filters.timeCommitment.length > 0) {
    body.timeCommitment = filters.timeCommitment;
  }

  const response = await fetch(`${getApiBaseUrl()}/vacancies/public/search`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
    cache: 'no-store', // always fetch fresh search results
  });

  if (!response.ok)
    throw new Error(`Failed to search vacancies (HTTP ${response.status})`);

  return response.json() as Promise<PaginatedResponse<GeneralVacancy>>;
}

// GET /vacancies/public/existing-tags
export async function getPublicTags(): Promise<string[]> {
  const response = await fetch(
    `${getApiBaseUrl()}/vacancies/public/existing-tags`,
    {
      next: { revalidate: 300, tags: ['vacancy-tags'] },
    },
  );

  if (!response.ok)
    throw new Error(`Failed to load tags (HTTP ${response.status})`);

  return response.json() as Promise<string[]>;
}

// GET /vacancies/browse/:vacancyId — returns null on 404 or 400 (ParseUUIDPipe rejects invalid UUIDs with 400)
export async function getPublicVacancyById(
  vacancyId: string,
): Promise<GeneralVacancy | null> {
  const response = await fetch(
    `${getApiBaseUrl()}/vacancies/browse/${encodeURIComponent(vacancyId)}`,
    {
      next: { revalidate: 60, tags: [`vacancy-${vacancyId}`] },
    },
  );

  if (response.status === 404 || response.status === 400) return null;

  if (!response.ok)
    throw new Error(`Failed to load vacancy (HTTP ${response.status})`);

  return response.json() as Promise<GeneralVacancy>;
}

// GET /vacancies/public/:vacancyId/questions
export async function getPublicVacancyQuestions(
  vacancyId: string,
): Promise<PublicVacancyQuestion[]> {
  const response = await fetch(
    `${getApiBaseUrl()}/vacancies/public/${encodeURIComponent(vacancyId)}/questions`,
    {
      next: { revalidate: 60, tags: [`vacancy-${vacancyId}`] },
    },
  );

  if (response.status === 404 || response.status === 400) return [];

  if (!response.ok)
    throw new Error(
      `Failed to load screening questions (HTTP ${response.status})`,
    );

  return response.json() as Promise<PublicVacancyQuestion[]>;
}
