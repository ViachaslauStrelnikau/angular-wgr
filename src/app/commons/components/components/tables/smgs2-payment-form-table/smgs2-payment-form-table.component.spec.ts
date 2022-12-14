import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Smgs2PaymentFormTableComponent } from './smgs2-payment-form-table.component';

describe('Smgs2PaymentFormTableComponent', () => {
  let component: Smgs2PaymentFormTableComponent;
  let fixture: ComponentFixture<Smgs2PaymentFormTableComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ Smgs2PaymentFormTableComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Smgs2PaymentFormTableComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
