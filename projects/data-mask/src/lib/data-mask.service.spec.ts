import { TestBed } from '@angular/core/testing';

import { DataMaskService } from './data-mask.service';

describe('DataMaskService', () => {
  let service: DataMaskService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(DataMaskService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
