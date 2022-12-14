import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Smgs2CargoFormTableComponent } from './smgs2-cargo-form-table.component';

describe('CargoFormTableComponent', () => {
  let component: Smgs2CargoFormTableComponent;
  let fixture: ComponentFixture<Smgs2CargoFormTableComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ Smgs2CargoFormTableComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Smgs2CargoFormTableComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
