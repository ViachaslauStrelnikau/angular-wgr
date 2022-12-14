import { ComponentFixture, TestBed } from '@angular/core/testing';

import { VgctgrDangrDetailsComponent } from './vgctgr-dangr-details.component';

describe('VgctgrDangrDetailsComponent', () => {
  let component: VgctgrDangrDetailsComponent;
  let fixture: ComponentFixture<VgctgrDangrDetailsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ VgctgrDangrDetailsComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(VgctgrDangrDetailsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
