import { Injectable, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';
import { Observable } from 'rxjs';

export interface Episode {
  id: number; name: string; airDate: string; episodeCode: string;
  season: number; episodeNumber: number; characterCount: number;
}
export interface EpisodeResponse {
  info: { count: number; pages: number; next: string | null; prev: string | null };
  results: Episode[];
}
export interface Character {
  id: number; name: string; image: string; locationId: number | null; locationName: string;
}
export interface EpisodeDetails {
  id: number; name: string; airDate: string; episodeCode: string; characters: Character[];
}
export interface Location {
  id: number; name: string; type: string; dimension: string;
}

@Injectable({ providedIn: 'root' })
export class EpisodeService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = `${environment.bffUrl}/api/v1/episodes`;

  public episodes = signal<Episode[]>([]);
  public loading = signal<boolean>(false);
  public error = signal<string | null>(null);
  public currentPage = signal<number>(1);
  public totalPages = signal<number>(0);

  public loadEpisodes(page: number, searchTerm: string = ''): void {
    this.loading.set(true); this.error.set(null);
    let url = `${this.apiUrl}?page=${page}`;
    if (searchTerm) url += `&name=${encodeURIComponent(searchTerm)}`;

    this.http.get<EpisodeResponse>(url).subscribe({
      next: (response) => {
        this.episodes.set(response.results);
        this.totalPages.set(response.info.pages);
        this.currentPage.set(page);
        this.loading.set(false);
      },
      error: () => {
        this.error.set('No pudimos procesar la transmisión.');
        this.episodes.set([]); this.totalPages.set(0); this.loading.set(false);
      }
    });
  }

  public getEpisodeDetails(id: number): Observable<EpisodeDetails> {
    return this.http.get<EpisodeDetails>(`${this.apiUrl}/${id}/details`);
  }

  public getLocationDetails(id: number): Observable<Location> {
    return this.http.get<Location>(`${this.apiUrl}/location/${id}`);
  }
}
