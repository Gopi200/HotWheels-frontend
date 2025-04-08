import { TestBed } from '@angular/core/testing';

import { YearreportService } from './yearreport.service';

describe('YearreportService', () => {
  let service: YearreportService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(YearreportService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
