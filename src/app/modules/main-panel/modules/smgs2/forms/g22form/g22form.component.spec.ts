import { ComponentFixture, TestBed } from '@angular/core/testing';

import { G22formComponent } from './g22form.component';

describe('G22formComponent', () => {
  let component: G22formComponent;
  let fixture: ComponentFixture<G22formComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ G22formComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(G22formComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
