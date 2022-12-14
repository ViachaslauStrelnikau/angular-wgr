import { ComponentFixture, TestBed } from '@angular/core/testing';

import { VgctgrCtDetailsComponent } from './vgctgr-ct-details.component';

describe('VgctgrCtDetailsComponent', () => {
  let component: VgctgrCtDetailsComponent;
  let fixture: ComponentFixture<VgctgrCtDetailsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ VgctgrCtDetailsComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(VgctgrCtDetailsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
