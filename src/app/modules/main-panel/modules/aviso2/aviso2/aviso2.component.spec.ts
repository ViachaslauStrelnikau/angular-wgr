import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Aviso2Component } from './aviso2.component';

describe('Aviso2Component', () => {
  let component: Aviso2Component;
  let fixture: ComponentFixture<Aviso2Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ Aviso2Component ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Aviso2Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
