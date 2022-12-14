import { ComponentFixture, TestBed } from '@angular/core/testing';

import { VgctgrFormComponent } from './vgctgr-form.component';

describe('VgctgrFormComponent', () => {
  let component: VgctgrFormComponent;
  let fixture: ComponentFixture<VgctgrFormComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ VgctgrFormComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(VgctgrFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
