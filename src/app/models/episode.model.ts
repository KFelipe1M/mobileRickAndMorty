// Importação da API para os episódios //
import { ApiInfo  } from "./character.model";

export interface Episode {
    id: number;
    name: string;
    air_date: string;
    episode: string;
    characters: string[];
    url: string;

}

export interface EpisodeApiResponse {
    info: ApiInfo;
    results: Episode[];
}

export interface EpisodeFilters {
    page?: number;
    name?: string;
    episode?: string;
}