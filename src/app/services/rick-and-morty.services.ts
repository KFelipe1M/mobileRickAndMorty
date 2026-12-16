import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpErrorResponse, HttpParams } from '@angular/common/http';
import { Observable, catchError, forkJoin, map, of, throwError } from 'rxjs';
import { Character,CharacterApiResponse, CharacterFilters } from '../models/character.model';
import { EpisodeApiResponse, EpisodeFilters } from '../models/episode.model';

export interface CharacterQueryResult {
  data: CharacterApiResponse;
  notFound: boolean;
}

export interface EpisodeQueryResult{
  data: EpisodeApiResponse;
  notFound: boolean;
}

@Injectable({
  providedIn: 'root',
})
export class RickAndMortyService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = 'https://rickandmortyapi.com/api';

  //Personagens//
  getCharacters(filters: CharacterFilters = {}): Observable<CharacterQueryResult> {
    let params = new HttpParams();

    if (filters.page && filters.page > 0) {
      params = params.set('page', String(filters.page));
    }
    if (filters.name?.trim()) {
      params = params.set('name', filters.name.trim());
    }
    if (filters.status) {
      params = params.set('status', filters.status);
    }
    if (filters.species?.trim()) {
      params = params.set('species', filters.species.trim());
    }
    if (filters.gender) {
      params = params.set('gender', filters.gender);
    }

    return this.http
      .get<CharacterApiResponse>(`${this.baseUrl}/character`, { params })
      .pipe(
        map((data): CharacterQueryResult => ({
          data,
          notFound: false,
        })),
        catchError((error: HttpErrorResponse) => {
          if (error.status === 404) {
            return of<CharacterQueryResult>({
              data: {
                info: { count: 0, pages: 0, next: null, prev: null },
                results: [],
              },
              notFound: true,
            });
          }

          return throwError(() => error);
        })
      );
  }


  //Episódios// 
  getEpisodes(filters: EpisodeFilters={}): Observable<EpisodeQueryResult> {
   let params = new HttpParams();
  
    if (filters.page && filters.page > 0) {
      params = params.set('page', String(filters.page));
    }
    if (filters.name?.trim()) {
      params = params.set('name', filters.name.trim());
    }
    if (filters.episode) {
      params = params.set('episode', filters.episode.trim());
    }

    return this.http
      .get<EpisodeApiResponse>(`${this.baseUrl}/episode`, { params })
      .pipe(
        map((data): EpisodeQueryResult => ({
          data,
          notFound: false,
        })),
        catchError((error: HttpErrorResponse) => {
          if (error.status === 404) {
            return of<EpisodeQueryResult>({
              data: {
                info: { count: 0, pages: 0, next: null, prev: null },
                results: [],
              },
              notFound: true,
            });
          }

          return throwError(() => error);
        })
      );
  }


getCharactersByUrls(urls: string[]): Observable<Character[]>{
  if (!urls.length){
    return of<Character[]>([]);
  }

  return forkJoin(urls.map((url) => this.http.get<Character>(url)));
 }
}