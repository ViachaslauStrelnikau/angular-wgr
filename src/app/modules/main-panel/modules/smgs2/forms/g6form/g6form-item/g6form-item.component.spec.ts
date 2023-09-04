import { ComponentFixture, TestBed } from '@angular/core/testing';

import { G6formItemComponent } from './g6form-item.component';

describe('G6formItemComponent', () => {
  let component: G6formItemComponent;
  let fixture: ComponentFixture<G6formItemComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ G6formItemComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(G6formItemComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
