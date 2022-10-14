import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Smgs2Component } from './smgs2.component';

describe('Smgs2Component', () => {
  let component: Smgs2Component;
  let fixture: ComponentFixture<Smgs2Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ Smgs2Component ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Smgs2Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
