import { ComponentFixture, TestBed } from '@angular/core/testing';
import { EpisodeListComponent } from './episode-list.component';
import { EpisodeService, Episode } from '../services/episode.service';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { of } from 'rxjs';
import { signal } from '@angular/core';

describe('EpisodeListComponent', () => {
  let component: EpisodeListComponent;
  let fixture: ComponentFixture<EpisodeListComponent>;
  
  // Definimos un tipo para el mock que coincida con lo que el componente espera
  let episodeServiceMock: {
    episodes: ReturnType<typeof signal<Episode[]>>;
    loading: ReturnType<typeof signal<boolean>>;
    error: ReturnType<typeof signal<string | null>>;
    currentPage: ReturnType<typeof signal<number>>;
    totalPages: ReturnType<typeof signal<number>>;
    loadEpisodes: jasmine.Spy;
    getEpisodeDetails: jasmine.Spy;
    getLocationDetails: jasmine.Spy;
  };

  beforeEach(async () => {
    episodeServiceMock = {
      episodes: signal<Episode[]>([]),
      loading: signal<boolean>(false),
      error: signal<string | null>(null),
      currentPage: signal<number>(1),
      totalPages: signal<number>(0),
      loadEpisodes: jasmine.createSpy('loadEpisodes'),
      getEpisodeDetails: jasmine.createSpy('getEpisodeDetails').and.returnValue(of({})),
      getLocationDetails: jasmine.createSpy('getLocationDetails').and.returnValue(of({}))
    };

    await TestBed.configureTestingModule({
      imports: [EpisodeListComponent, HttpClientTestingModule],
      providers: [
        { provide: EpisodeService, useValue: episodeServiceMock }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(EpisodeListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should show empty state when no episodes found', () => {
    episodeServiceMock.episodes.set([]);
    episodeServiceMock.loading.set(false);
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('.empty-state')?.textContent).toContain('No se encontraron episodios');
  });

  it('should show skeleton loading when loading is true', () => {
    episodeServiceMock.episodes.set([]);
    episodeServiceMock.loading.set(true);
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelectorAll('.skeleton-card').length).toBeGreaterThan(0);
  });

  it('should list episodes when data is present', () => {
    episodeServiceMock.episodes.set([
      { id: 1, name: 'Pilot', season: 1, episodeNumber: 1, episodeCode: 'S01E01', characterCount: 5 }
    ]);
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelectorAll('.episode-card').length).toBe(1);
    expect(compiled.querySelector('h2')?.textContent).toContain('Pilot');
  });
});
