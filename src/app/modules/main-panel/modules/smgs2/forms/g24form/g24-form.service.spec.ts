import { TestBed } from '@angular/core/testing';

import { G24FormService } from './g24-form.service';

describe('G24FormService', () => {
  let service: G24FormService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(G24FormService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
