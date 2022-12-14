import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NsiCarrierComponent } from './nsi-carrier.component';

describe('NsiCarrierComponent', () => {
  let component: NsiCarrierComponent;
  let fixture: ComponentFixture<NsiCarrierComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ NsiCarrierComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NsiCarrierComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
