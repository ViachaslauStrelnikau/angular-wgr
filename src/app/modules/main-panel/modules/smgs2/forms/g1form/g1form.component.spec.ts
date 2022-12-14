import { ComponentFixture, TestBed } from '@angular/core/testing';

import { G1formComponent } from './g1form.component';

describe('G1formComponent', () => {
  let component: G1formComponent;
  let fixture: ComponentFixture<G1formComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ G1formComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(G1formComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
