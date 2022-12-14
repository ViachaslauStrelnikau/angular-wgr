import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PerevozFormTableComponent } from './perevoz-form-table.component';

describe('PerevozFormTableComponent', () => {
  let component: PerevozFormTableComponent;
  let fixture: ComponentFixture<PerevozFormTableComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PerevozFormTableComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PerevozFormTableComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
