import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NsiGngComponent } from './nsi-gng.component';

describe('NsiGngComponent', () => {
  let component: NsiGngComponent;
  let fixture: ComponentFixture<NsiGngComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ NsiGngComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NsiGngComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
