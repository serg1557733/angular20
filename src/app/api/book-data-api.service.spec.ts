import { TestBed } from '@angular/core/testing';

import { BookDataApiService } from './book-data-api.service';

describe('BookDataApiService', () => {
  let service: BookDataApiService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(BookDataApiService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
