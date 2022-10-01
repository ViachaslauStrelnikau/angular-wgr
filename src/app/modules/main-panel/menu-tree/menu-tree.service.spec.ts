import { TestBed } from '@angular/core/testing';

import { MenuTreeService } from './menu-tree.service';

describe('MenuTreeService', () => {
  let service: MenuTreeService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(MenuTreeService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
