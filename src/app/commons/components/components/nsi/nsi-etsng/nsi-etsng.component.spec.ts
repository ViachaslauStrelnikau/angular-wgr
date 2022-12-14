import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NsiEtsngComponent } from './nsi-etsng.component';

describe('NsiEtsngComponent', () => {
  let component: NsiEtsngComponent;
  let fixture: ComponentFixture<NsiEtsngComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ NsiEtsngComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NsiEtsngComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
