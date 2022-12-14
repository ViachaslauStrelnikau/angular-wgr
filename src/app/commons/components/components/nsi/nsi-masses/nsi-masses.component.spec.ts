import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NsiMassesComponent } from './nsi-masses.component';

describe('NsiMassesComponent', () => {
  let component: NsiMassesComponent;
  let fixture: ComponentFixture<NsiMassesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ NsiMassesComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NsiMassesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
