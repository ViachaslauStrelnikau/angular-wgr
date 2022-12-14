import { ComponentFixture, TestBed } from '@angular/core/testing';

import { VgctgrGrDetailsComponent } from './vgctgr-gr-details.component';

describe('VgctgrGrDetailsComponent', () => {
  let component: VgctgrGrDetailsComponent;
  let fixture: ComponentFixture<VgctgrGrDetailsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ VgctgrGrDetailsComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(VgctgrGrDetailsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
