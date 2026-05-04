import { Component, OnInit, inject, signal } from '@angular/core';
import { EpisodeService, EpisodeDetails, Location } from '../services/episode.service';
import { FormsModule } from '@angular/forms';
import { toObservable } from '@angular/core/rxjs-interop';
import { debounceTime, distinctUntilChanged } from 'rxjs';

@Component({
  selector: 'app-episode-list',
  standalone: true,
  imports: [FormsModule],
  template: `
    <main class="container">
      <header class="header-banner">
        <h1>Rick & Morty Episodes</h1>
        <p>Arquitectura BFF • Data Aggregator Pattern • UX Optimizada</p>
        <div class="search-container">
          <input type="text" placeholder="Buscar episodio..." [ngModel]="searchTerm()" (ngModelChange)="searchTerm.set($event)" class="search-input" />
        </div>
      </header>
      
      @if (episodeService.error()) { 
        <div class="alert error">
          <strong>⚠️ Interrupción Dimensional:</strong> {{ episodeService.error() }}
          <button (click)="changePage(episodeService.currentPage())" class="btn-retry">Intentar de nuevo</button>
        </div> 
      }

      @if (episodeService.loading()) {
        <section class="grid-container">
          @for (skeleton of [1,2,3,4,5,6]; track skeleton) {
            <div class="skeleton-card"><div class="skeleton-title"></div><div class="skeleton-text"></div></div>
          }
        </section>
      } @else if (episodeService.episodes().length === 0 && !episodeService.loading()) {
        <div class="empty-state">
          <p>🔭 No se encontraron episodios en esta realidad para "{{ searchTerm() }}".</p>
        </div>
      } @else {
        <section class="grid-container">
          @for (episode of episodeService.episodes(); track episode.id) {
            @defer (on viewport) {
              <article class="episode-card" (click)="openModal(episode.id)">
                <div class="card-header">
                  <div class="title-group">
                    <h2>{{ episode.name }}</h2>
                    <span class="season-badge">T{{ episode.season }} - E{{ episode.episodeNumber }}</span>
                  </div>
                  <span class="code-badge">{{ episode.episodeCode }}</span>
                </div>
                <div class="card-body">
                  <p><strong>Personajes:</strong> {{ episode.characterCount }} (Haz clic para ver)</p>
                </div>
              </article>
            } @placeholder { <div class="skeleton-card"><div class="skeleton-title"></div></div> }
          }
        </section>
        
        @if (episodeService.totalPages() > 0) {
          <nav class="pagination-controls">
            <button [disabled]="episodeService.currentPage() === 1" (click)="changePage(episodeService.currentPage() - 1)">← Anterior</button>
            <span class="page-indicator">Multiverso {{ episodeService.currentPage() }} de {{ episodeService.totalPages() }}</span>
            <button [disabled]="episodeService.currentPage() === episodeService.totalPages()" (click)="changePage(episodeService.currentPage() + 1)">Siguiente →</button>
          </nav>
        }
      }

      <!-- MODAL CON @defer PARA CARGAR DETALLES (AGGREGATOR) -->
      @if (selectedEpisodeId()) {
        <div class="modal-backdrop" (click)="closeModal()">
          <div class="modal-content" (click)="$event.stopPropagation()">
            <button class="close-btn" (click)="closeModal()">×</button>
            
            @defer (when selectedEpisodeId() !== null) {
              @if (detailsLoading()) {
                <div class="loader-container"><div class="spinner"></div><p>Decodificando personajes...</p></div>
              } @else if (episodeDetails()) {
                <h2>{{ episodeDetails()?.name }}</h2>
                <p class="modal-subtitle">Personajes en este episodio:</p>
                
                <div class="characters-grid">
                  @for (char of episodeDetails()?.characters; track char.id) {
                    <div class="character-card">
                      <img [src]="char.image" [alt]="char.name" loading="lazy">
                      <div class="char-info">
                        <h3>{{ char.name }}</h3>
                        <p>{{ char.locationName }}</p>
                        @if (char.locationId) {
                          <button class="btn-location" (click)="viewLocation(char.locationId)">📍 Ver Ubicación</button>
                        }
                      </div>
                    </div>
                  }
                </div>
              }
            }
          </div>
        </div>
      }

      <!-- MODAL DE UBICACIÓN -->
      @if (selectedLocation()) {
        <div class="modal-backdrop z-top" (click)="selectedLocation.set(null)">
          <div class="modal-content small-modal" (click)="$event.stopPropagation()">
            <button class="close-btn" (click)="selectedLocation.set(null)">×</button>
            <h2>Planeta / Ubicación</h2>
            <div class="location-details">
              <p><strong>Nombre:</strong> {{ selectedLocation()?.name }}</p>
              <p><strong>Tipo:</strong> {{ selectedLocation()?.type }}</p>
              <p><strong>Dimensión:</strong> {{ selectedLocation()?.dimension }}</p>
            </div>
          </div>
        </div>
      }
    </main>
  `,
  styleUrls: ['./episode-list.component.css']
})
export class EpisodeListComponent implements OnInit {
  public readonly episodeService = inject(EpisodeService);
  public searchTerm = signal<string>('');
  
  // Estado para modales
  public selectedEpisodeId = signal<number | null>(null);
  public episodeDetails = signal<EpisodeDetails | null>(null);
  public detailsLoading = signal<boolean>(false);
  public selectedLocation = signal<Location | null>(null);

  constructor() {
    toObservable(this.searchTerm).pipe(debounceTime(300), distinctUntilChanged()).subscribe(term => {
      this.episodeService.loadEpisodes(1, term);
    });
  }

  ngOnInit(): void {}

  changePage(newPage: number): void {
    this.episodeService.loadEpisodes(newPage, this.searchTerm());
  }

  openModal(id: number): void {
    this.selectedEpisodeId.set(id);
    this.detailsLoading.set(true);
    this.episodeDetails.set(null);
    this.episodeService.getEpisodeDetails(id).subscribe({
      next: (data) => {
        this.episodeDetails.set(data);
        this.detailsLoading.set(false);
      },
      error: () => this.detailsLoading.set(false)
    });
  }

  closeModal(): void {
    this.selectedEpisodeId.set(null);
    this.episodeDetails.set(null);
  }

  viewLocation(id: number): void {
    this.episodeService.getLocationDetails(id).subscribe(loc => {
      this.selectedLocation.set(loc);
    });
  }
}
