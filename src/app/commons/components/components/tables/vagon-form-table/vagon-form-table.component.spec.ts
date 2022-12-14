import { ComponentFixture, TestBed } from '@angular/core/testing';

import { VagonFormTableComponent } from './vagon-form-table.component';

describe('VagonFormTableComponent', () => {
  let component: VagonFormTableComponent;
  let fixture: ComponentFixture<VagonFormTableComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ VagonFormTableComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(VagonFormTableComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
