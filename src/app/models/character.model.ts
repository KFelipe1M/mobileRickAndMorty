// Importação da API com as informações para os personagens //

export type CharacterStatusApi = 'Alive' | 'Dead' | 'unknown';
export type CharacterGenderApi = 'Female' | 'Male' | 'Genderless' | 'unknown';

export interface CharacterLocationRef {
  name: string;
  url: string;
}

export interface Character {
  id: number;
  name: string;
  status: CharacterStatusApi;
  species: string;
  type: string;
  gender: CharacterGenderApi;
  origin: CharacterLocationRef;
  location: CharacterLocationRef;
  image: string;
  episode: string[];
  url: string;
  created: string;
}

export interface ApiInfo {
  count: number;
  pages: number;
  next: string | null;
  prev: string | null;
}

export interface CharacterApiResponse {
  info: ApiInfo;
  results: Character[];
}

export interface CharacterFilters {
  page?: number;
  name?: string;
  status?: CharacterStatusApi | '';
  species?: string;
  gender?: CharacterGenderApi | '';
}