import { ComponentFixture, TestBed } from '@angular/core/testing';

import { G24TreeComponent } from './g24-tree.component';

describe('G24TreeComponent', () => {
  let component: G24TreeComponent;
  let fixture: ComponentFixture<G24TreeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ G24TreeComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(G24TreeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
