import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpErrorResponse, HttpParams } from '@angular/common/http';
import { Observable, catchError, of, throwError } from 'rxjs';
import { CharacterApiResponse, CharacterFilters } from '../models/character.model';

export interface CharacterQueryResult {
  data: CharacterApiResponse;
  notFound: boolean;
}

@Injectable({
  providedIn: 'root',
})
export class RickAndMortyService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = 'https://rickandmortyapi.com/api';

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
        catchError((error: HttpErrorResponse) => {
          if (error.status === 404) {
            return of({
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
}