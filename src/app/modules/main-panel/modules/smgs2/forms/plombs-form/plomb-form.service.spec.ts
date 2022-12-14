import { TestBed } from '@angular/core/testing';

import { PlombFormService } from './plomb-form.service';

describe('PlombFormService', () => {
  let service: PlombFormService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(PlombFormService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
