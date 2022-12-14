import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NsiUpakComponent } from './nsi-upak.component';

describe('NsiUpakComponent', () => {
  let component: NsiUpakComponent;
  let fixture: ComponentFixture<NsiUpakComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ NsiUpakComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NsiUpakComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
