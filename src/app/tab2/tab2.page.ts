import { Component, OnInit, inject } from '@angular/core';
import { Character } from '../models/character.model';
import { Episode } from '../models/episode.model';
import {
  EpisodeQueryResult,
  RickAndMortyService,
} from '../services/rick-and-morty.services';

@Component({
  selector: 'app-tab2',
  templateUrl: 'tab2.page.html',
  styleUrls: ['tab2.page.scss'],
  standalone: false,
})
export class Tab2Page implements OnInit {
  private readonly api = inject(RickAndMortyService);

  episodes: Episode[] = [];
  currentPage = 1;
  totalPages = 0;
  totalCount = 0;
  hasNextPage = false;
  hasPrevPage = false;

  searchName = '';
  searchCode = '';

  isLoading = false;
  isLoadingMore = false;
  notFound = false;
  errorMessage: string | null = null;

  selectedEpisode: Episode | null = null;
  episodeCharacters: Character[] = [];
  isLoadingCharacters = false;

  ngOnInit(): void {
    this.loadEpisodes(1, false);
  }

  applyFilters(): void {
    this.loadEpisodes(1, false);
  }

  clearFilters(): void {
    this.searchName = '';
    this.searchCode = '';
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
        episode: this.searchCode,
      })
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