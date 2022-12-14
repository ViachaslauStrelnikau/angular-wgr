import { ComponentFixture, TestBed } from '@angular/core/testing';

import { G24DetailsComponent } from './g24-details.component';

describe('G24DetailsComponent', () => {
  let component: G24DetailsComponent;
  let fixture: ComponentFixture<G24DetailsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ G24DetailsComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(G24DetailsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
