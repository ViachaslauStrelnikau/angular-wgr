import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NsiOtprComponent } from './nsi-otpr.component';

describe('NsiOtprComponent', () => {
  let component: NsiOtprComponent;
  let fixture: ComponentFixture<NsiOtprComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ NsiOtprComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NsiOtprComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
