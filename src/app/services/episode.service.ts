import { Injectable, inject, signal } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { environment } from '../../environments/environment';
import { Observable, catchError, map, of, tap, throwError } from 'rxjs';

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

  // Cache para evitar peticiones repetidas al BFF
  private cache = new Map<string, EpisodeResponse>();

  public episodes = signal<Episode[]>([]);
  public loading = signal<boolean>(false);
  public error = signal<string | null>(null);
  public currentPage = signal<number>(1);
  public totalPages = signal<number>(0);

  public loadEpisodes(page: number, searchTerm: string = ''): void {
    const cacheKey = `${page}-${searchTerm}`;
    
    if (this.cache.has(cacheKey)) {
      this.updateState(this.cache.get(cacheKey)!, page);
      return;
    }

    this.loading.set(true); 
    this.error.set(null);
    
    let url = `${this.apiUrl}?page=${page}`;
    if (searchTerm) url += `&name=${encodeURIComponent(searchTerm)}`;

    this.http.get<EpisodeResponse>(url).pipe(
      map((response: EpisodeResponse) => {
        this.cache.set(cacheKey, response);
        return response;
      }),
      catchError((err: HttpErrorResponse) => {
        this.error.set('No se pudo establecer conexión con el multiverso. Intenta de nuevo.');
        this.episodes.set([]); 
        this.totalPages.set(0); 
        this.loading.set(false);
        return throwError(() => err);
      })
    ).subscribe((response: EpisodeResponse) => {
      this.updateState(response, page);
    });
  }

  private updateState(response: EpisodeResponse, page: number): void {
    this.episodes.set(response.results);
    this.totalPages.set(response.info.pages);
    this.currentPage.set(page);
    this.loading.set(false);
  }

  public getEpisodeDetails(id: number): Observable<EpisodeDetails> {
    return this.http.get<EpisodeDetails>(`${this.apiUrl}/${id}/details`);
  }

  public getLocationDetails(id: number): Observable<Location> {
    return this.http.get<Location>(`${this.apiUrl}/location/${id}`);
  }
}
