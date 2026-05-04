import { ComponentFixture, TestBed } from '@angular/core/testing';
import { EpisodeListComponent } from './episode-list.component';
import { EpisodeService } from '../services/episode.service';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { of } from 'rxjs';
import { signal } from '@angular/core';

describe('EpisodeListComponent', () => {
  let component: EpisodeListComponent;
  let fixture: ComponentFixture<EpisodeListComponent>;
  let episodeServiceMock: any;

  beforeEach(async () => {
    episodeServiceMock = {
      episodes: signal([]),
      loading: signal(false),
      error: signal(null),
      currentPage: signal(1),
      totalPages: signal(0),
      loadEpisodes: jasmine.createSpy('loadEpisodes')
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
