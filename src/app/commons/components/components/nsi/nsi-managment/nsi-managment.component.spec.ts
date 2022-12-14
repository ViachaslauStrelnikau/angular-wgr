import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NsiManagementComponent } from './nsi-management.component';

describe('NsiManagmentComponent', () => {
  let component: NsiManagementComponent;
  let fixture: ComponentFixture<NsiManagementComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ NsiManagementComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NsiManagementComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
