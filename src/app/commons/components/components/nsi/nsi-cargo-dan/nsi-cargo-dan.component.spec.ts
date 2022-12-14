import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NsiCargoDanComponent } from './nsi-cargo-dan.component';

describe('NsiCargoDanComponent', () => {
  let component: NsiCargoDanComponent;
  let fixture: ComponentFixture<NsiCargoDanComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ NsiCargoDanComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NsiCargoDanComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
