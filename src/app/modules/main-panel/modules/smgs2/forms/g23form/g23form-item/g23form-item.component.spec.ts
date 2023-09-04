import { ComponentFixture, TestBed } from '@angular/core/testing';

import { G23formItemComponent } from './g23form-item.component';

describe('G23formItemComponent', () => {
  let component: G23formItemComponent;
  let fixture: ComponentFixture<G23formItemComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ G23formItemComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(G23formItemComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
