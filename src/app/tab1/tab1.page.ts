import { Component, OnInit, inject } from '@angular/core';
import {
  Character,
  CharacterGenderApi,
  CharacterStatusApi,
} from '../models/character.model';
import {
  CharacterQueryResult,
  RickAndMortyService,
} from '../services/rick-and-morty.services';

@Component({
  selector: 'app-tab1',
  templateUrl: 'tab1.page.html',
  styleUrls: ['tab1.page.scss'],
  standalone: false,
})
export class Tab1Page implements OnInit {
  private readonly api = inject(RickAndMortyService);

  characters: Character[] = [];
  currentPage = 1;
  totalPages = 0;
  totalCount = 0;
  hasNextPage = false;
  hasPrevPage = false;

  searchName = '';
  selectedStatus: CharacterStatusApi | '' = '';
  selectedSpecies = '';
  selectedGender: CharacterGenderApi | '' = '';

  isLoading = false;
  isLoadingMore = false;
  notFound = false;
  errorMessage: string | null = null;

  ngOnInit(): void {
    this.loadCharacters(1, false);
  }

  applyFilters(): void {
    this.loadCharacters(1, false);
  }

  clearFilters(): void {
    this.searchName = '';
    this.selectedStatus = '';
    this.selectedSpecies = '';
    this.selectedGender = '';
    this.loadCharacters(1, false);
  }

  goToPage(page: number): void {
    if (page < 1 || (this.totalPages > 0 && page > this.totalPages)) {
      return;
    }
    this.loadCharacters(page, false);
  }

  loadMore(): void {
    if (!this.hasNextPage || this.isLoadingMore || this.isLoading) {
      return;
    }
    this.loadCharacters(this.currentPage + 1, true);
  }

  loadCharacters(page: number, append: boolean): void {
    this.errorMessage = null;
    this.notFound = false;

    if (append) {
      this.isLoadingMore = true;
    } else {
      this.isLoading = true;
    }

    this.api
      .getCharacters({
        page,
        name: this.searchName,
        status: this.selectedStatus,
        species: this.selectedSpecies,
        gender: this.selectedGender,
      })
      .subscribe({
        next: (response: CharacterQueryResult) => {
          this.currentPage = page;
          this.totalPages = response.data.info.pages;
          this.totalCount = response.data.info.count;
          this.hasNextPage = Boolean(response.data.info.next);
          this.hasPrevPage = Boolean(response.data.info.prev);
          this.notFound = response.notFound;

          this.characters = append
            ? [...this.characters, ...response.data.results]
            : response.data.results;

          this.isLoading = false;
          this.isLoadingMore = false;
        },
        error: () => {
          this.isLoading = false;
          this.isLoadingMore = false;
          if (!append) {
            this.characters = [];
          }
          this.errorMessage =
            'Não foi possível comunicar com a API do Rick and Morty. Verifique sua conexão e tente novamente.';
        },
      });
  }

  formatStatus(status: CharacterStatusApi): string {
    const map: Record<CharacterStatusApi, string> = {
      Alive: 'Vivo',
      Dead: 'Morto',
      unknown: 'Desconhecido',
    };
    return map[status] ?? 'Desconhecido';
  }

  getStatusColor(status: CharacterStatusApi): string {
    const colors: Record<CharacterStatusApi, string> = {
      Alive: 'success',
      Dead: 'danger',
      unknown: 'medium',
    };
    return colors[status] ?? 'medium';
  }

  formatGender(gender: CharacterGenderApi): string {
    const map: Record<CharacterGenderApi, string> = {
      Female: 'Feminino',
      Male: 'Masculino',
      Genderless: 'Sem gênero',
      unknown: 'Desconhecido',
    };
    return map[gender] ?? 'Desconhecido';
  }

  formatPlace(placeName?: string): string | null {
    if (!placeName || placeName.trim().toLowerCase() === 'unknown') {
      return null;
    }
    return placeName;
  }

  trackByCharacterId(_index: number, character: Character): number {
    return character.id;
  }
}