import { ComponentFixture, TestBed } from '@angular/core/testing';

import { G6formComponent } from './g6form.component';

describe('G6formComponent', () => {
  let component: G6formComponent;
  let fixture: ComponentFixture<G6formComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ G6formComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(G6formComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
