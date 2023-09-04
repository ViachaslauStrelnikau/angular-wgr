import { ComponentFixture, TestBed } from '@angular/core/testing';

import { G22formItemComponent } from './g22form-item.component';

describe('G22formItemComponent', () => {
  let component: G22formItemComponent;
  let fixture: ComponentFixture<G22formItemComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ G22formItemComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(G22formItemComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
