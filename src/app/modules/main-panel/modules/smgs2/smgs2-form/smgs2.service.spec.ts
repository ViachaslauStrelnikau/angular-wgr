import { TestBed } from '@angular/core/testing';

import { Smgs2Service } from './smgs2.service';

describe('Smgs2Service', () => {
  let service: Smgs2Service;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Smgs2Service);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
