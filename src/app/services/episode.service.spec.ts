import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { EpisodeService, EpisodeResponse } from './episode.service';
import { environment } from '../../environments/environment';

describe('EpisodeService', () => {
  let service: EpisodeService;
  let httpMock: HttpTestingController;

  const mockResponse: EpisodeResponse = {
    info: { count: 1, pages: 1, next: null, prev: null },
    results: [
      { id: 1, name: 'Pilot', airDate: 'December 2, 2013', episodeCode: 'S01E01', season: 1, episodeNumber: 1, characterCount: 19 }
    ]
  };

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [EpisodeService]
    });
    service = TestBed.inject(EpisodeService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should load episodes and update signals', () => {
    service.loadEpisodes(1);

    const req = httpMock.expectOne(`${environment.bffUrl}/api/v1/episodes?page=1`);
    expect(req.request.method).toBe('GET');
    req.flush(mockResponse);

    expect(service.episodes()).toEqual(mockResponse.results);
    expect(service.loading()).toBeFalse();
    expect(service.error()).toBeNull();
  });

  it('should handle error when API fails', () => {
    service.loadEpisodes(1);

    const req = httpMock.expectOne(`${environment.bffUrl}/api/v1/episodes?page=1`);
    req.error(new ProgressEvent('error'));

    expect(service.episodes()).toEqual([]);
    expect(service.loading()).toBeFalse();
    expect(service.error()).toBeTruthy();
  });

  it('should use cache for subsequent requests', () => {
    // Primera petición
    service.loadEpisodes(1);
    const req1 = httpMock.expectOne(`${environment.bffUrl}/api/v1/episodes?page=1`);
    req1.flush(mockResponse);

    // Segunda petición (debería venir del caché)
    service.loadEpisodes(1);
    httpMock.expectNone(`${environment.bffUrl}/api/v1/episodes?page=1`);
    
    expect(service.episodes()).toEqual(mockResponse.results);
  });
});
