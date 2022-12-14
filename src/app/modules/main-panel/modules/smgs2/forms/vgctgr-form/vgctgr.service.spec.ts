import { TestBed } from '@angular/core/testing';

import { VgctgrService } from './vgctgr.service';

describe('VgctgrService', () => {
  let service: VgctgrService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(VgctgrService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
