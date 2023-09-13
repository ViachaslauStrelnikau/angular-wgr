import { TestBed } from '@angular/core/testing';

import { NetworkAbstractService } from './network-abstract.service';

describe('NetworkAbstractService', () => {
  let service: NetworkAbstractService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(NetworkAbstractService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
