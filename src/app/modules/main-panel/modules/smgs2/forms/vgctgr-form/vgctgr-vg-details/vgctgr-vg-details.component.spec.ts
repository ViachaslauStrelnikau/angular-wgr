import { ComponentFixture, TestBed } from '@angular/core/testing';

import { VgctgrVgDetailsComponent } from './vgctgr-vg-details.component';

describe('VgctgrVgDetailsComponent', () => {
  let component: VgctgrVgDetailsComponent;
  let fixture: ComponentFixture<VgctgrVgDetailsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ VgctgrVgDetailsComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(VgctgrVgDetailsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
