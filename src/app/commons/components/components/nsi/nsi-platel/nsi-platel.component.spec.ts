import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NsiPlatelComponent } from './nsi-platel.component';

describe('NsiPlatelComponent', () => {
  let component: NsiPlatelComponent;
  let fixture: ComponentFixture<NsiPlatelComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ NsiPlatelComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NsiPlatelComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
