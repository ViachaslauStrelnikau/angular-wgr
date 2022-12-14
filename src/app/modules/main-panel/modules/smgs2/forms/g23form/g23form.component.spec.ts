import { ComponentFixture, TestBed } from '@angular/core/testing';

import { G23formComponent } from './g23form.component';

describe('G23formComponent', () => {
  let component: G23formComponent;
  let fixture: ComponentFixture<G23formComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ G23formComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(G23formComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
