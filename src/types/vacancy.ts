// Matched DTOs in backend/src/vacancy/dto/

export type TimeCommitment = 'FULL_TIME' | 'PART_TIME' | 'PROJECT_BASED';

export type LanguageLevel = 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2' | 'NATIVE';

export interface LanguageRequirement {
  code?: string;
  level?: LanguageLevel;
}

export interface GeneralVacancy {
  id: string;
  name: string;
  description: string;
  minSalary?: number | null;
  maxSalary?: number | null;
  numberOfSubmissions?: number;
  timeCommitment?: TimeCommitment;
  languageRequirements?: LanguageRequirement[];
  requiredYearsOfExperience?: number;
  tags?: string[];
  createdAt?: string;
}

export interface PublicVacancyQuestion {
  vacancyId: string;
  questionId: string;
  isRequired: boolean;
  label: string;
  type: 'boolean' | 'text' | 'dropdown';
  answerOptions?: string[] | null;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface PublicVacancyFilters {
  name?: string;
  tags?: string[];
  timeCommitment?: TimeCommitment[];
  page?: number;
  limit?: number;
}
