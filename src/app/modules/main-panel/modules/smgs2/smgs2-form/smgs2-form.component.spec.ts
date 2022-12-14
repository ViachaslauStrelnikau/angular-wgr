import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Smgs2FormComponent } from './smgs2-form.component';

describe('Smgs2Component', () => {
  let component: Smgs2FormComponent;
  let fixture: ComponentFixture<Smgs2FormComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ Smgs2FormComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Smgs2FormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
