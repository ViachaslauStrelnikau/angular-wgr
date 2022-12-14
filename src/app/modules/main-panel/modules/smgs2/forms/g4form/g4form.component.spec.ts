import { ComponentFixture, TestBed } from '@angular/core/testing';

import { G4formComponent } from './g4form.component';

describe('G4formComponent', () => {
  let component: G4formComponent;
  let fixture: ComponentFixture<G4formComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ G4formComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(G4formComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
