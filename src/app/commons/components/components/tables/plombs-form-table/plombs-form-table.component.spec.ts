import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PlombsFormTableComponent } from './plombs-form-table.component';

describe('PlombsFormTableComponent', () => {
  let component: PlombsFormTableComponent;
  let fixture: ComponentFixture<PlombsFormTableComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PlombsFormTableComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PlombsFormTableComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
