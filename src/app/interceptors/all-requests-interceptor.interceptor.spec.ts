import { TestBed } from '@angular/core/testing';

import { AllRequestsInterceptorInterceptor } from './all-requests-interceptor.interceptor';

describe('AllRequestsInterceptorInterceptor', () => {
  beforeEach(() => TestBed.configureTestingModule({
    providers: [
      AllRequestsInterceptorInterceptor
      ]
  }));

  it('should be created', () => {
    const interceptor: AllRequestsInterceptorInterceptor = TestBed.inject(AllRequestsInterceptorInterceptor);
    expect(interceptor).toBeTruthy();
  });
});
