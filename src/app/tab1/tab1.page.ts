import { ChangeDetectionStrategy, ChangeDetectorRef, Component, OnInit, inject } from '@angular/core';
import {Character,CharacterGenderApi,CharacterStatusApi,} from '../models/character.model';
import {CharacterQueryResult,RickAndMortyService,} from '../services/rick-and-morty.services';
import { finalize } from 'rxjs';

@Component({
  selector: 'app-tab1',
  templateUrl: 'tab1.page.html',
  styleUrls: ['tab1.page.scss'],
  standalone: false,
})
export class Tab1Page implements OnInit {
  private readonly api = inject(RickAndMortyService);
  private readonly cdr = inject(ChangeDetectorRef);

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

  // função para corrigir um erro de carregamento infinito  //
  // a solução foi deixar o filtro todos já ativo sem mostrar as opções//
  
  ngOnInit(): void {
    this.selectFilters();
    this.loadCharacters(1, false);
  }

  ionViewWillEnter(): void{
    if (!this.isLoading && this.characters.length === 0 && !this.errorMessage){
     this.selectFilters();
     this.loadCharacters(1, false);
    }
  }
  
  selectFilters(): void{
   this.searchName = '';
   this.selectedStatus = '';
   this.selectedSpecies = '';
   this.selectedGender = '';
  }

  applyFilters(): void {
    this.loadCharacters(1, false);
  }

  clearFilters(): void {
    this.selectFilters();
    this.loadCharacters(1, false);
  }

  ////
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
    this.cdr.detectChanges();

    try{
      this.api
        .getCharacters({
          page,
          name: this.searchName,
          status: this.selectedStatus,
          species: this.selectedSpecies,
          gender: this.selectedGender,
        })

      .pipe(
        finalize(()=>{
         this.isLoading = false;
         this.isLoadingMore = false;
         this.cdr.detectChanges();
      }
    )
  )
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
          this.cdr.detectChanges();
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
  } catch (err){
    console.error('[tab1Page] Falha em sincronizar loadCharacters', err);
    this.isLoading = false;
    this.isLoadingMore = false;
    this.errorMessage = 'Erro inesperado ao iniciar a busca de personagens.';
    this.cdr.detectChanges();
  }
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