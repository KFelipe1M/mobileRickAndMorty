import { ChangeDetectionStrategy, ChangeDetectorRef, Component, OnInit, inject } from '@angular/core';
import { Character } from '../models/character.model';
import { Episode } from '../models/episode.model';
import {EpisodeQueryResult,RickAndMortyService,} from '../services/rick-and-morty.services';
import { finalize } from 'rxjs';

@Component({
  selector: 'app-tab2',
  templateUrl: 'tab2.page.html',
  standalone: false,
})
export class Tab2Page implements OnInit {
  private readonly api = inject(RickAndMortyService);
  private readonly cdr = inject(ChangeDetectorRef);

  episodes: Episode[] = [];
  currentPage = 1;
  totalPages = 0;
  totalCount = 0;
  hasNextPage = false;
  hasPrevPage = false;

  searchName = '';
  searchSeason = '';

  isLoading = false;
  isLoadingMore = false;
  notFound = false;
  errorMessage: string | null = null;

  selectedEpisode: Episode | null = null;
  episodeCharacters: Character[] = [];
  isLoadingCharacters = false;

  

  ngOnInit(): void {
    this.selectFilters();
    this.loadEpisodes(1, false);
  }

  ionViewWillEnter() {
    if (!this.isLoading && this.episodes.length === 0 && !this.errorMessage){
     this.selectFilters();
     this.loadEpisodes(1, false);
    }
  }
  
  get hasActiveFilters(): boolean {
    return Boolean(this.searchName.trim() || this.searchSeason.trim());
  }

  selectFilters(): void {
    this.searchName = '';
    this.searchSeason = '';
  }

  applyFilters(): void {
    this.loadEpisodes(1, false);
  }

  clearFilters(): void {
    this.searchName = '';
    this.searchSeason = '';
    this.loadEpisodes(1, false);
  }

  goToPage(page: number): void {
    if (page < 1 || (this.totalPages > 0 && page > this.totalPages)) {
      return;
    }
    this.loadEpisodes(page, false);
  }

  loadMore(): void {
    if (!this.hasNextPage || this.isLoadingMore || this.isLoading) {
      return;
    }
    this.loadEpisodes(this.currentPage + 1, true);
  }

  loadEpisodes(page: number, append: boolean): void {
    this.errorMessage = null;
    this.notFound = false;

    if (append) {
      this.isLoadingMore = true;
    } else {
      this.isLoading = true;
    }
    
    this.api
      .getEpisodes({
        page,
        name: this.searchName,
        episode: this.searchSeason,
      })
      .pipe(
        finalize(()=>{
          this.isLoading = false;
          this.isLoadingMore = false;
          this.cdr.detectChanges();
        })
      )

      .subscribe({
        next: (response: EpisodeQueryResult) => {
          this.currentPage = page;
          this.totalPages = response.data.info.pages;
          this.totalCount = response.data.info.count;
          this.hasNextPage = Boolean(response.data.info.next);
          this.hasPrevPage = Boolean(response.data.info.prev);
          this.notFound = response.notFound;

          this.episodes = append
            ? [...this.episodes, ...response.data.results]
            : response.data.results;

          this.isLoading = false;
          this.isLoadingMore = false;
        },
        error: () => {
          this.isLoading = false;
          this.isLoadingMore = false;
          if (!append) {
            this.episodes = [];
          }
          this.errorMessage =
            'Não foi possível comunicar com a API do Rick and Morty. Verifique sua conexão e tente novamente.';
        },
      });
  }

  extractSeasonNumber(episode: string): number | null {
    const match = /^S(\d+)E\d+$/i.exec(episode.trim());
    return match ? Number(match[1]) : null;
  }

  extractEpisodeNumber(episode: string): number | null {
    const match = /^S\d+E(\d+)$/i.exec(episode.trim());
    return match ? Number(match[1]) : null;
  }

  viewEpisodeCharacters(episode: Episode): void {
    this.selectedEpisode = episode;
    this.episodeCharacters = [];
    this.isLoadingCharacters = true;

    this.api.getCharactersByUrls(episode.characters).subscribe({
      next: (chars) => {
        this.episodeCharacters = chars;
        this.isLoadingCharacters = false;
      },
      error: () => {
        this.isLoadingCharacters = false;
      },
    });
  }

  closeEpisodeCharacters(): void {
    this.selectedEpisode = null;
    this.episodeCharacters = [];
  }

  trackByEpisodeId(_index: number, episode: Episode): number {
    return episode.id;
  }
}