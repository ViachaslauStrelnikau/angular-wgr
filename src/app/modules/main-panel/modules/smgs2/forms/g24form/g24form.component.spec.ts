import { ComponentFixture, TestBed } from '@angular/core/testing';

import { G24formComponent } from './g24form.component';

describe('G24formComponent', () => {
  let component: G24formComponent;
  let fixture: ComponentFixture<G24formComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ G24formComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(G24formComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
